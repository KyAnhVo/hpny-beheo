#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.10"
# dependencies = ["pillow>=11.3", "pillow-heif"]
# ///
"""Recursively convert images to resized .webp, without metadata.

Each original is deleted on success, or moved if --move-originals is given.
Existing .webp files, hidden folders and node_modules are left alone.

Usage: uv run all_to_webp.py [DIR] [--move-originals DIR] [--dry-run]
"""

import argparse
import io
import os
import shutil
import sys
from concurrent.futures import ProcessPoolExecutor, as_completed
from pathlib import Path

from PIL import Image, ImageCms, ImageOps
from pillow_heif import register_heif_opener

# File extensions for these come from Pillow. Deliberately absent: icons (ICO, ICNS),
# which must stay as they are, and layered or vector sources (PSD, EPS).
FORMATS = {"JPEG", "MPO", "PNG", "GIF", "AVIF", "HEIF", "TIFF", "BMP", "DIB",
           "JPEG2000", "QOI", "TGA", "PPM"}
ANIMATED = {"GIF", "PNG", "AVIF"}
WEBP_LIMIT = 16383  # largest edge the format allows


def source_extensions() -> set[str]:
    register_heif_opener()
    return {ext for ext, fmt in Image.registered_extensions().items()
            if fmt in FORMATS and fmt in Image.OPEN}


def prepare(im: Image.Image, max_size: int) -> tuple[Image.Image, bytes | None]:
    """Return an upright, resized 8-bit RGB(A) copy and the colour profile to embed."""
    icc = im.info.get("icc_profile")
    out = ImageOps.exif_transpose(im)  # bake in rotation, as EXIF is dropped
    if out.mode.startswith("I;16"):  # a plain convert() would clip to white
        out = out.convert("I").point(lambda v: v * (1 / 256)).convert("L")
        icc = None
    elif out.mode in ("I", "F"):
        raise ValueError(f"unsupported pixel format: {out.mode}")
    elif out.mode in ("CMYK", "L") and icc:  # profile doesn't describe RGB: apply it
        out = ImageCms.profileToProfile(out, ImageCms.ImageCmsProfile(io.BytesIO(icc)),
                                        ImageCms.createProfile("sRGB"), outputMode="RGB")
        icc = None
    elif out.mode not in ("RGB", "RGBA", "RGBX", "P"):
        icc = None
    out = out.convert("RGBA" if out.has_transparency_data else "RGB")
    out.thumbnail((max_size, max_size), Image.Resampling.LANCZOS)  # never enlarges
    return out, icc


def convert(src: Path, dst: Path, quality: int, max_size: int) -> None:
    """Write src to dst as WebP. dst only appears once it is complete and verified."""
    tmp = dst.with_name(dst.name + ".tmp")
    options = {"format": "WEBP", "quality": quality, "exif": b"", "xmp": b""}
    try:
        with Image.open(src) as im:
            count = getattr(im, "n_frames", 1)
            animated = count > 1 and im.format in ANIMATED
            # MPO's extra images are previews or depth/HDR maps, so only those are dropped.
            if count > 1 and not animated and im.format != "MPO":
                raise ValueError(f"contains {count} images, WebP would keep only one")
            if animated:
                # An APNG may start with a fallback still that isn't part of the animation.
                first = 1 if getattr(im, "default_image", False) else 0
                frames, durations = [], []
                for i in range(first, count):
                    im.seek(i)
                    im.load()
                    out, icc = prepare(im, max_size)
                    frames.append(out)
                    durations.append(round(im.info.get("duration") or 100))
                loop = im.info.get("loop")
                if im.format == "GIF":  # GIF counts repeats, WebP counts plays; 0 = forever
                    loop = 1 if loop is None else loop and loop + 1
                out = frames[0]
                options |= {"save_all": True, "append_images": frames[1:],
                            "duration": durations, "loop": loop or 0}
            else:
                out, icc = prepare(im, max_size)
            out.save(tmp, icc_profile=icc, **options)
        with Image.open(tmp) as check:
            for i in range(check.n_frames):
                check.seek(i)
                check.load()
            if check.size != out.size:
                raise ValueError(f"size mismatch: {check.size} != {out.size}")
        os.replace(tmp, dst)
    finally:
        tmp.unlink(missing_ok=True)


def process(src: Path, dst: Path, backup: Path | None, quality: int, max_size: int) -> None:
    if backup and backup.exists():
        raise FileExistsError(f"backup already exists: {backup}")
    convert(src, dst, quality, max_size)
    if backup:
        backup.parent.mkdir(parents=True, exist_ok=True)
        shutil.move(src, backup)
    else:
        src.unlink()


def find_images(root: Path) -> list[Path]:
    extensions = source_extensions()
    found = []
    for folder, subfolders, names in os.walk(root):
        subfolders[:] = [d for d in subfolders if d != "node_modules" and not d.startswith(".")]
        found += [p for p in (Path(folder, n) for n in names)
                  if p.suffix.lower() in extensions and p.is_file()]
    return sorted(found)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("root", nargs="?", default=".", type=Path, metavar="DIR",
                        help="directory to search (default: current directory)")
    parser.add_argument("-m", "--move-originals", type=Path, metavar="DIR",
                        help="move originals here, keeping subfolders, instead of deleting them")
    parser.add_argument("-q", "--quality", type=int, default=82, choices=range(1, 101),
                        metavar="1-100", help="WebP quality (default: %(default)s)")
    parser.add_argument("-s", "--max-size", type=int, default=2400, metavar="PX",
                        help="longest edge in pixels (default: %(default)s)")
    parser.add_argument("-j", "--jobs", type=int, default=min(4, os.cpu_count() or 1),
                        help="images to convert at once (default: %(default)s)")
    parser.add_argument("-n", "--dry-run", action="store_true",
                        help="show what would happen without changing anything")
    args = parser.parse_args()
    if not args.root.is_dir():
        parser.error(f"not a directory: {args.root}")
    if args.jobs < 1:
        parser.error("--jobs must be at least 1")
    if not 1 <= args.max_size <= WEBP_LIMIT:
        parser.error(f"--max-size must be between 1 and {WEBP_LIMIT}")
    if args.move_originals and args.move_originals.resolve().is_relative_to(args.root.resolve()):
        parser.error("--move-originals must be outside the searched directory")

    converted = skipped = failed = 0
    todo: dict[Path, Path] = {}  # dst -> src, so a.jpg and a.png can't collide
    for src in find_images(args.root):
        dst = src.with_suffix(".webp")
        if dst.exists() or dst in todo:
            print(f"SKIP  {src} ({dst.name} already exists or is claimed)", file=sys.stderr)
            skipped += 1
            continue
        todo[dst] = src
        if args.dry_run:
            print(f"WOULD {src} -> {dst.name}")

    if args.dry_run:
        print(f"{len(todo)} to convert, {skipped} skipped")
        return 1 if skipped else 0

    with ProcessPoolExecutor(args.jobs, initializer=register_heif_opener) as pool:
        futures = {}
        for dst, src in todo.items():
            backup = args.move_originals and args.move_originals / src.relative_to(args.root)
            job = pool.submit(process, src, dst, backup, args.quality, args.max_size)
            futures[job] = (src, dst)
        for job in as_completed(futures):
            src, dst = futures[job]
            try:
                job.result()
            except Exception as e:  # keep going with the other images
                print(f"FAIL  {src}: {e}", file=sys.stderr)
                failed += 1
            else:
                print(f"OK    {src} -> {dst.name}", flush=True)
                converted += 1

    print(f"{converted} converted, {skipped} skipped, {failed} failed")
    return 1 if failed or skipped else 0


if __name__ == "__main__":
    sys.exit(main())
