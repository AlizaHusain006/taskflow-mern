export default function FileMascot({ onClick, isActive }) {
  return (
    <button
      type="button"
      className={`file-mascot ${isActive ? 'is-focused' : ''}`}
      onClick={onClick}
      aria-label="Open References"
    >
      <span className="mascot-tooltip mono">References</span>
      <svg
        width="68"
        height="72"
        viewBox="0 0 68 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Headphone band */}
        <path
          d="M12 31C12 17 22 8 34 8C46 8 56 17 56 31"
          stroke="#252836"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        {/* Left & Right headphone cups */}
        <rect x="6" y="26" width="9" height="16" rx="4.5" fill="#B8D8FF" stroke="#252836" strokeWidth="2.5" />
        <rect x="53" y="26" width="9" height="16" rx="4.5" fill="#B8D8FF" stroke="#252836" strokeWidth="2.5" />

        {/* Paper body */}
        <path
          d="M15 20C15 16.6863 17.6863 14 21 14H41L53 26V58C53 61.3137 50.3137 64 47 64H21C17.6863 64 15 61.3137 15 58V20Z"
          fill="#FFFDF7"
          stroke="#252836"
          strokeWidth="2.5"
        />
        {/* Folded corner */}
        <path
          d="M41 14V23C41 24.6569 42.3431 26 44 26H53L41 14Z"
          fill="#E5D9FF"
          stroke="#252836"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Eyes */}
        <circle cx="27" cy="39" r="2.6" fill="#252836" />
        <circle cx="41" cy="39" r="2.6" fill="#252836" />
        {/* Blush cheeks */}
        <ellipse cx="22.5" cy="44" rx="3.2" ry="1.8" fill="#FFB8C6" />
        <ellipse cx="45.5" cy="44" rx="3.2" ry="1.8" fill="#FFB8C6" />
        {/* Smile */}
        <path
          d="M29.5 45.5C31 48 37 48 38.5 45.5"
          stroke="#252836"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}
