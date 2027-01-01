// Illustrations for the three selected projects. They show the idea of each app and are not
// screenshots. They are decoration, so screen readers skip them.

// Bergen GO!: a challenge only counts within 200 m of the place.
function MapArt() {
  return (
    <svg viewBox="0 0 1120 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="1120" height="480" fill="#dff0d8" />
      <path d="M0 330C150 280 250 372 420 350S700 400 820 352S1020 330 1120 372V480H0Z" fill="#a9d8f5" />
      <g fill="none" stroke="#fff" strokeWidth="14">
        <path d="M-20 90C200 120 330 60 520 130S900 210 1140 120" />
        <path d="M250 -20C270 120 210 220 260 340" />
        <path d="M800 -20C770 90 840 200 800 340" />
      </g>
      <circle cx="560" cy="230" r="150" fill="#0071e3" fillOpacity="0.16" stroke="#0071e3" strokeWidth="3" />
      <path d="M560 230H710" stroke="#0071e3" strokeWidth="3" strokeDasharray="7 7" />
      <text x="728" y="240" fill="#0058b0" className="art-text">200 m</text>
      <path d="M560 232C527 190 516 172 516 150A44 44 0 0 1 604 150C604 172 593 190 560 232Z" fill="#ff3b30" />
      <circle cx="560" cy="150" r="16" fill="#fff" />
    </svg>
  );
}

// ChallengeResolver: location, photo and answer are all needed.
function StepsArt() {
  return (
    <svg viewBox="0 0 540 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="steps" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5e5ce6" />
          <stop offset="1" stopColor="#bf5af2" />
        </linearGradient>
      </defs>
      <rect width="540" height="420" fill="url(#steps)" />
      {["Location", "Photo", "Answer"].map((label, i) => (
        <g key={label} transform={`translate(100 ${78 + i * 92})`}>
          <rect width="340" height="76" rx="22" fill="#fff" />
          <text x="28" y="48" fill="#1d1d1f" className="art-text">{label}</text>
          <circle cx="298" cy="38" r="17" fill="#34c759" />
          <path d="M290 38L296 44L307 32" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
    </svg>
  );
}

// SportsWorld: a football club.
function PitchArt() {
  const players = [[104, 210], [180, 120], [180, 300], [236, 210], [350, 130], [350, 290], [420, 210]];
  return (
    <svg viewBox="0 0 540 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="540" height="420" fill="#30b455" />
      {[0, 2, 4].map((i) => (
        <rect key={i} x={i * 90} width="90" height="420" fill="#2ba64d" />
      ))}
      <g fill="none" stroke="#fff" strokeOpacity="0.85" strokeWidth="3">
        <rect x="60" y="66" width="420" height="288" rx="4" />
        <path d="M270 66V354M60 140H128V280H60M480 140H412V280H480" />
        <circle cx="270" cy="210" r="52" />
      </g>
      {players.map(([x, y], i) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="16" fill={i === 4 ? "#ffd60a" : "#fff"} />
      ))}
    </svg>
  );
}

const ART = {
  BergenGO: MapArt,
  ChallengeResolver: StepsArt,
  SportsWorld: PitchArt,
};

export default function ProjectArt({ repo }) {
  const Art = ART[repo];
  return Art ? <Art /> : null;
}
