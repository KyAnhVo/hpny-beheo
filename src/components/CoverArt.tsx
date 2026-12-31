import './CoverArt.css'

const PETALS = [0, 72, 144, 216, 288]
const MAI = '#ffd23f' // yellow apricot blossom
const DAO = '#ff9db0' // pink peach blossom

function Flower({ x, y, size = 1, color }: { x: number; y: number; size?: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {PETALS.map((angle) => (
        <ellipse key={angle} cy="-9" rx="7" ry="8.5" fill={color} transform={`rotate(${angle})`} />
      ))}
      <circle r="4" fill="#b3261e" />
      <circle r="2" fill="#ffe08a" />
    </g>
  )
}

function Branch({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 200 160">
      <g fill="none" stroke="#5b2a1a" strokeLinecap="round">
        <path strokeWidth="7" d="M205 22C165 26 145 48 105 50" />
        <path strokeWidth="4" d="M105 50C75 52 55 44 28 58M150 36C146 66 128 84 122 112" />
        <path strokeWidth="3" d="M84 51C76 68 70 76 56 88M170 28C172 58 178 72 172 96" />
      </g>
      <Flower x={150} y={38} size={1.3} color={MAI} />
      <Flower x={104} y={50} size={1.1} color={DAO} />
      <Flower x={62} y={48} color={MAI} />
      <Flower x={28} y={58} size={0.7} color={DAO} />
      <Flower x={56} y={88} size={0.8} color={MAI} />
      <Flower x={134} y={80} size={0.9} color={DAO} />
      <Flower x={122} y={112} size={0.75} color={MAI} />
      <Flower x={174} y={92} size={1.1} color={MAI} />
      <Flower x={186} y={52} size={0.9} color={DAO} />
    </svg>
  )
}

function Lantern({ className }: { className: string }) {
  return (
    <svg className={`cover-art-lantern ${className}`} viewBox="0 0 60 170">
      <path d="M30 0V52M30 108V126" stroke="#f0cf7a" strokeWidth="1.5" />
      <ellipse cx="30" cy="80" rx="27" ry="25" fill="#f04a32" />
      <g fill="none" stroke="#ffc35c" strokeWidth="1.5">
        <ellipse cx="30" cy="80" rx="27" ry="25" />
        <ellipse cx="30" cy="80" rx="14" ry="25" />
        <path d="M30 55V105" />
      </g>
      <path d="M19 52h22v6H19zM19 102h22v6H19z" fill="#f0cf7a" />
      <path d="M30 126V160M26 126L24 156M34 126L36 156" stroke="#f0cf7a" strokeWidth="2" />
      <circle cx="30" cy="126" r="4" fill="#f0cf7a" />
    </svg>
  )
}

/** Tet decoration for the book covers: gold frame, blossoms and lanterns. */
function CoverArt() {
  return (
    <div className="cover-art" aria-hidden="true">
      <div className="cover-art-frame" />
      <Branch className="cover-art-branch" />
      <Branch className="cover-art-branch cover-art-branch-low" />
      <Lantern className="cover-art-lantern-big" />
      <Lantern className="cover-art-lantern-small" />
    </div>
  )
}

export default CoverArt
