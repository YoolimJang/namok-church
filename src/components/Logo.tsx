export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 440 200"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Bare tree */}
      <g fill="none" stroke="#b0a898" strokeWidth="6" strokeLinecap="round">
        {/* Trunk */}
        <line x1="80" y1="190" x2="80" y2="80" />
        {/* Main branches */}
        <line x1="80" y1="80" x2="55" y2="30" />
        <line x1="80" y1="80" x2="105" y2="25" />
        {/* Sub branches left */}
        <line x1="65" y1="50" x2="40" y2="25" />
        <line x1="80" y1="110" x2="50" y2="80" />
        <line x1="50" y1="80" x2="35" y2="60" />
        {/* Sub branches right */}
        <line x1="95" y1="55" x2="120" y2="35" />
        <line x1="80" y1="120" x2="110" y2="90" />
        <line x1="110" y1="90" x2="125" y2="70" />
        {/* Small leaf bud */}
        <ellipse cx="52" cy="85" rx="4" ry="7" fill="#b0a898" stroke="none" transform="rotate(-20 52 85)" />
      </g>
      {/* Text */}
      <text x="155" y="120" fontFamily="'Noto Serif KR', serif" fontSize="58" fontWeight="400" fill="#4a4a4a">
        나목교회
      </text>
    </svg>
  );
}
