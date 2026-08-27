function AuthDoodleBackground({ dark }) {
  const stroke = dark
    ? "rgba(148, 163, 184, 0.18)"
    : "rgba(100, 116, 139, 0.25)";
  const fill = dark ? "rgba(148, 163, 184, 0.18)" : "rgba(148, 163, 184, 0.35)";

  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 1100 800"
      preserveAspectRatio="xMidYMid slice"
      style={{ pointerEvents: "none" }}
    >
      <g className="doodle-sway">
        <path
          d="M40 80 Q60 60 80 80 Q100 100 120 80 Q140 60 160 80"
          stroke={stroke}
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      </g>
      <g className="doodle-sway" style={{ animationDelay: "1.5s" }}>
        <path
          d="M900 150 Q920 130 940 150 Q960 170 980 150 Q1000 130 1020 150"
          stroke={stroke}
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      </g>
      <g className="doodle-float" style={{ animationDelay: "1s" }}>
        <circle
          cx="55"
          cy="340"
          r="18"
          stroke={stroke}
          strokeWidth="1.8"
          fill="none"
        />
        <circle
          cx="55"
          cy="340"
          r="10"
          stroke={stroke}
          strokeWidth="1.2"
          fill="none"
        />
      </g>
      <g className="doodle-float" style={{ animationDelay: "3s" }}>
        <circle
          cx="1010"
          cy="400"
          r="22"
          stroke={stroke}
          strokeWidth="1.8"
          fill="none"
        />
        <circle
          cx="1010"
          cy="400"
          r="13"
          stroke={stroke}
          strokeWidth="1.2"
          fill="none"
        />
      </g>
      <g className="doodle-drift">
        <polygon
          points="155,55 175,90 135,90"
          stroke={stroke}
          strokeWidth="1.8"
          fill="none"
          strokeLinejoin="round"
        />
      </g>
      <g className="doodle-drift" style={{ animationDelay: "3s" }}>
        <polygon
          points="940,740 955,768 925,768"
          stroke={stroke}
          strokeWidth="1.8"
          fill="none"
          strokeLinejoin="round"
        />
      </g>
      <g className="doodle-pulse" style={{ animationDelay: "1s" }}>
        <circle cx="820" cy="760" r="3" fill={fill} />
        <circle cx="832" cy="752" r="3" fill={fill} />
        <circle cx="844" cy="760" r="3" fill={fill} />
        <circle cx="832" cy="768" r="3" fill={fill} />
      </g>
      <g className="doodle-sway" style={{ animationDelay: "4s" }}>
        <line
          x1="880"
          y1="320"
          x2="920"
          y2="320"
          stroke={stroke}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <polyline
          points="910,312 920,320 910,328"
          stroke={stroke}
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="doodle-sway" style={{ animationDelay: "3s" }}>
        <path d="M60 500 Q80 480 100 500 Q120 520 140 500 Q160 480 180 500" stroke={stroke} strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </g>

      <g className="doodle-spin-slow" style={{ transformOrigin: "95px 200px" }}>
        <g transform="translate(95 200)">
          <line x1="0" y1="-14" x2="0" y2="14" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <line x1="-14" y1="0" x2="14" y2="0" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <line x1="-10" y1="-10" x2="10" y2="10" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <line x1="10" y1="-10" x2="-10" y2="10" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        </g>
      </g>
      <g className="doodle-spin-slow" style={{ transformOrigin: "980px 90px", animationDelay: "4s", animationDirection: "reverse" }}>
        <g transform="translate(980 90)">
          <line x1="0" y1="-12" x2="0" y2="12" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <line x1="-12" y1="0" x2="12" y2="0" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <line x1="-8" y1="-8" x2="8" y2="8" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <line x1="8" y1="-8" x2="-8" y2="8" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        </g>
      </g>

      <g className="doodle-pulse" style={{ animationDelay: "2s" }}>
        <circle cx="850" cy="130" r="16" stroke={stroke} strokeWidth="1.5" fill="none" />
      </g>
      <g className="doodle-drift" style={{ animationDelay: "1.5s" }}>
        <polygon points="70,430 82,452 58,452" stroke={stroke} strokeWidth="1.5" fill="none" strokeLinejoin="round" />
      </g>
      <g className="doodle-float" style={{ animationDelay: "2s" }}>
        <line x1="100" y1="580" x2="100" y2="620" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        <polyline points="92,610 100,620 108,610" stroke={stroke} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="doodle-pulse" style={{ animationDelay: "3s" }}>
        <circle cx="170" cy="150" r="3" fill={fill} />
        <circle cx="182" cy="142" r="3" fill={fill} />
        <circle cx="194" cy="150" r="3" fill={fill} />
        <circle cx="182" cy="158" r="3" fill={fill} />
      </g>
      <g className="doodle-float" style={{ animationDelay: "0.5s" }}>
        <path d="M980 480 A20 20 0 1 0 1000 460 A30 30 0 1 0 950 490" stroke={stroke} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </g>
      <g className="doodle-float" style={{ animationDelay: "2.5s" }}>
        <path d="M60 240 A16 16 0 1 0 76 224 A24 24 0 1 0 36 248" stroke={stroke} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </g>
      <g className="doodle-drift" style={{ animationDelay: "5s" }}>
        <g transform="translate(900 220)">
          <line x1="-10" y1="-6" x2="10" y2="-6" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="-10" y1="6" x2="10" y2="6" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="-4" y1="-12" x2="-4" y2="12" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="4" y1="-12" x2="4" y2="12" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      </g>
      <g className="doodle-sway" style={{ animationDelay: "1s" }}>
        <polyline points="190,280 182,304 192,304 184,328" stroke={stroke} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="doodle-spin-slow" style={{ transformOrigin: "960px 650px", animationDelay: "8s" }}>
        <g transform="translate(960 650)">
          <line x1="-8" y1="-8" x2="8" y2="8" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <line x1="8" y1="-8" x2="-8" y2="8" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

export default AuthDoodleBackground;
