/** A decorative arrangement of counting beads, tiles and repeating shapes. */
export default function PatternBoard() {
  return (
    <svg aria-hidden="true" viewBox="0 0 470 300" width="470" height="300" fill="none">
      <defs>
        <pattern id="board-dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.15" fill="#779483" />
        </pattern>
      </defs>
      <rect width="470" height="300" rx="22" fill="#193F36" />
      <rect x="12" y="12" width="446" height="276" fill="url(#board-dots)" />
      <g transform="rotate(-7 240 150)" stroke="#142E29" strokeWidth="3" strokeLinejoin="round">
        <rect x="51" y="49" width="132" height="132" rx="14" fill="#ECAF82" />
        <rect x="47" y="43" width="132" height="132" rx="14" fill="#F8CC63" />
        <path d="M67 145 113 67l46 78Z" fill="#183E36" />
        <path d="M84 134l29-49 29 49Z" stroke="#F8CC63" strokeWidth="2" />
        <rect x="172" y="110" width="139" height="136" rx="14" fill="#8B715F" />
        <rect x="168" y="103" width="139" height="136" rx="14" fill="#F5A286" />
        <circle cx="237" cy="171" r="45" fill="#F9EED6" />
        <circle cx="237" cy="171" r="28" fill="#B2C8B0" />
        <circle cx="237" cy="171" r="11" fill="#193F36" />
        <rect x="301" y="55" width="105" height="105" rx="13" fill="#6A8D7D" />
        <rect x="298" y="49" width="105" height="105" rx="13" fill="#B7D2BA" />
        <path d="M313 137v-22h22V93h22V71h29v66Z" fill="#21473D" />
        <path d="M57 212h88m-88 18h88" stroke="#F6E8C9" strokeWidth="3" strokeLinecap="round" />
        {[69, 86, 103].map(x => <rect key={x} x={x} y="201" width="13" height="23" rx="6" fill="#F8CC63" />)}
        {[102, 119].map(x => <rect key={x} x={x} y="219" width="13" height="23" rx="6" fill="#B7D2BA" />)}
        <path d="m355 181 7 18 18 7-18 7-7 18-7-18-18-7 18-7Z" fill="#F8CC63" />
      </g>
    </svg>
  );
}
