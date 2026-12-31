.PHONY: convert-asset

# Convert images in src/assets to WebP, deleting the originals.
# Pass script options with ARGS, e.g. make convert-asset ARGS=--dry-run
convert-asset:
	uv run scripts/all_to_webp.py src/assets $(ARGS)
