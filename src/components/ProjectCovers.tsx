// Inline SVG cover illustrations for the project cards. Ported 1:1 from the
// approved artifact design — keep edits here in sync with that source.

export function ThesisCover() {
  return (
    <svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="thesisBg" cx="50%" cy="38%" r="75%">
          <stop offset="0%" stopColor="#1b4536" />
          <stop offset="100%" stopColor="#0d1f18" />
        </radialGradient>
        <linearGradient id="thesisScan" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8be3ba" stopOpacity="0" />
          <stop offset="50%" stopColor="#8be3ba" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#8be3ba" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="400" height="240" fill="url(#thesisBg)" />
      <g stroke="#8be3ba" strokeWidth="2.5" strokeLinecap="round" opacity="0.85">
        <path d="M28 46 V26 H48" fill="none" />
        <path d="M352 26 H372 V46" fill="none" />
        <path d="M372 194 V214 H352" fill="none" />
        <path d="M48 214 H28 V194" fill="none" />
      </g>
      <g stroke="#8be3ba" strokeWidth="1" opacity="0.55" fill="none">
        <path d="M258 128 L253.6 156.3 L241 180 L222 196 L200 202 L178 196 L159 180 L146 156 L142 128 L146 100 L159 76 L178 60 L200 54 L222 60 L241 76 L253.6 100 Z" />
        <path d="M165 104 L175 99 L185 102" />
        <path d="M215 102 L225 99 L235 104" />
        <path d="M168 118 L176 113 L186 117 L176 122 Z" />
        <path d="M232 118 L224 113 L214 117 L224 122 Z" />
        <path d="M200 112 L198 126 L197 138 L200 143 L192 147 M200 143 L208 147" />
        <path d="M178 162 L189 157 L200 156 L211 157 L222 162 L211 167 L200 170 L189 167 Z" />
      </g>
      <g fill="#8be3ba" opacity="0.95">
        <circle cx="258" cy="128" r="2" /><circle cx="253.6" cy="156.3" r="2" /><circle cx="241" cy="180" r="2" />
        <circle cx="222" cy="196" r="2" /><circle cx="200" cy="202" r="2.4" /><circle cx="178" cy="196" r="2" />
        <circle cx="159" cy="180" r="2" /><circle cx="146" cy="156" r="2" /><circle cx="142" cy="128" r="2" />
        <circle cx="146" cy="100" r="2" /><circle cx="159" cy="76" r="2" /><circle cx="178" cy="60" r="2" />
        <circle cx="200" cy="54" r="2" /><circle cx="222" cy="60" r="2" /><circle cx="241" cy="76" r="2" />
        <circle cx="253.6" cy="100" r="2" />
        <circle cx="165" cy="104" r="2" /><circle cx="175" cy="99" r="2" /><circle cx="185" cy="102" r="2" />
        <circle cx="215" cy="102" r="2" /><circle cx="225" cy="99" r="2" /><circle cx="235" cy="104" r="2" />
        <circle cx="168" cy="118" r="2" /><circle cx="176" cy="113" r="2" /><circle cx="186" cy="117" r="2" /><circle cx="176" cy="122" r="2" />
        <circle cx="177" cy="117" r="3" opacity="0.9" />
        <circle cx="232" cy="118" r="2" /><circle cx="224" cy="113" r="2" /><circle cx="214" cy="117" r="2" /><circle cx="224" cy="122" r="2" />
        <circle cx="223" cy="117" r="3" opacity="0.9" />
        <circle cx="200" cy="112" r="2" /><circle cx="198" cy="126" r="2" /><circle cx="197" cy="138" r="2" />
        <circle cx="200" cy="143" r="2" /><circle cx="192" cy="147" r="2" /><circle cx="208" cy="147" r="2" />
        <circle cx="178" cy="162" r="2" /><circle cx="189" cy="157" r="2" /><circle cx="200" cy="156" r="2" />
        <circle cx="211" cy="157" r="2" /><circle cx="222" cy="162" r="2" /><circle cx="211" cy="167" r="2" />
        <circle cx="200" cy="170" r="2.4" /><circle cx="189" cy="167" r="2" />
      </g>
      <rect x="24" y="30" width="352" height="10" fill="url(#thesisScan)" />
      <g>
        <rect x="296" y="150" width="78" height="56" rx="6" fill="#0d1f18" stroke="#234a3b" />
        <text x="306" y="166" fontFamily="ui-monospace,monospace" fontSize="8" fill="#9bb8ab">ERROR BY GROUP</text>
        <rect x="306" y="172" width="18" height="6" rx="2" fill="#8be3ba" opacity="0.5" />
        <rect x="306" y="182" width="42" height="6" rx="2" fill="#8be3ba" opacity="0.75" />
        <rect x="306" y="192" width="58" height="6" rx="2" fill="#8be3ba" />
      </g>
    </svg>
  );
}

export function HepatitisCover() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 640" fontFamily="DejaVu Sans Mono, monospace">
      <defs>
        <linearGradient id="hepBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14382c" /><stop offset="1" stopColor="#0c1f19" />
        </linearGradient>
        <linearGradient id="hepArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6fdcae" stopOpacity=".35" /><stop offset="1" stopColor="#6fdcae" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1400" height="640" rx="28" fill="url(#hepBg)" />
      <rect x="50" y="40" width="640" height="430" rx="20" fill="#0f2a21" stroke="#2c6b53" strokeWidth="2" />
      <g stroke="#6fdcae" strokeWidth="3" fill="none" opacity=".28">
        <path d="M110,150 L82,215 M110,150 L138,215 M82,215 L68,265 M82,215 L96,265 M138,215 L124,265 M138,215 L152,265" />
        <path d="M630,150 L602,215 M630,150 L658,215 M602,215 L588,265 M602,215 L616,265 M658,215 L644,265 M658,215 L672,265" />
      </g>
      <g fill="#6fdcae" opacity=".28"><circle cx="110" cy="150" r="9" /><circle cx="630" cy="150" r="9" /></g>
      <g stroke="#6fdcae" strokeWidth="4" fill="none" strokeLinecap="round">
        <path d="M370,120 L260,230 M370,120 L480,230 M260,230 L200,350 M260,230 L320,350 M480,230 L420,350 M480,230 L540,350" />
      </g>
      <circle cx="370" cy="120" r="18" fill="#0f2a21" stroke="#6fdcae" strokeWidth="4" />
      <circle cx="260" cy="230" r="15" fill="#0f2a21" stroke="#6fdcae" strokeWidth="4" />
      <circle cx="480" cy="230" r="15" fill="#0f2a21" stroke="#6fdcae" strokeWidth="4" />
      <circle cx="200" cy="350" r="17" fill="#6fdcae" />
      <circle cx="320" cy="350" r="17" fill="#0f2a21" stroke="#f0907f" strokeWidth="4" />
      <circle cx="420" cy="350" r="17" fill="#0f2a21" stroke="#f0907f" strokeWidth="4" />
      <circle cx="540" cy="350" r="17" fill="#6fdcae" />
      <g fontSize="20" textAnchor="middle" fill="#9fd9c0">
        <text x="200" y="400">survived</text><text x="320" y="400" fill="#f0907f">died</text>
        <text x="420" y="400" fill="#f0907f">died</text><text x="540" y="400">survived</text>
      </g>
      <text x="370" y="446" textAnchor="middle" fontSize="22" letterSpacing="4" fill="#6fdcae">DECISION TREE · RANDOM FOREST</text>
      <rect x="730" y="40" width="620" height="430" rx="20" fill="#0f2a21" stroke="#2c6b53" strokeWidth="2" />
      <text x="780" y="86" fontSize="22" letterSpacing="4" fill="#6fdcae">ROC CURVE</text>
      <path d="M790,130 V410 H1290" fill="none" stroke="#2c6b53" strokeWidth="2" />
      <path d="M790,410 L1290,130" stroke="#4fb58b" strokeWidth="2" strokeDasharray="10 8" opacity=".6" />
      <path d="M790,410 C805,230 900,150 1290,130 V410 Z" fill="url(#hepArea)" />
      <path d="M790,410 C805,230 900,150 1290,130" fill="none" stroke="#6fdcae" strokeWidth="6" strokeLinecap="round" />
      <text x="1270" y="388" textAnchor="end" fontSize="26" fill="#9fd9c0">AUC</text>
      <text x="1270" y="340" textAnchor="end" fontSize="58" fontWeight="bold" fill="#c9f5e2">0.88</text>
      <text x="1040" y="446" textAnchor="middle" fontSize="20" fill="#4fb58b">false positive rate →</text>
      <g fontSize="22" textAnchor="middle" fill="#c9f5e2">
        <rect x="97" y="520" width="313" height="56" rx="28" fill="#123a2c" stroke="#4fb58b" strokeWidth="2" /><text x="253" y="556">19 clinical variables</text>
        <rect x="430" y="520" width="194" height="56" rx="28" fill="#123a2c" stroke="#4fb58b" strokeWidth="2" /><text x="527" y="556">GridSearchCV</text>
        <rect x="644" y="520" width="326" height="56" rx="28" fill="#123a2c" stroke="#4fb58b" strokeWidth="2" /><text x="807" y="556">repeated stratified CV</text>
        <rect x="990" y="520" width="313" height="56" rx="28" fill="#1f5a45" stroke="#6fdcae" strokeWidth="2" /><text x="1146" y="556" fill="#6fdcae" fontWeight="bold">top: prothrombin time</text>
      </g>
    </svg>
  );
}

export function EcommerceCover() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 560" fontFamily="DejaVu Sans Mono, monospace">
      <defs>
        <linearGradient id="ecombg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14382c" /><stop offset="1" stopColor="#0c1f19" />
        </linearGradient>
        <marker id="ecoar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M0,0 L10,5 L0,10 Z" fill="#6fdcae" />
        </marker>
      </defs>
      <rect width="1400" height="560" rx="28" fill="url(#ecombg)" />
      <rect x="50" y="40" width="1280" height="56" rx="28" fill="#0f2a21" stroke="#6fdcae" strokeWidth="2" strokeDasharray="12 8" />
      <text x="690" y="76" textAnchor="middle" fontSize="22" letterSpacing="6" fill="#6fdcae">DAGSTER · ORCHESTRATION</text>
      <rect x="50" y="440" width="1280" height="60" rx="14" fill="#123a2c" stroke="#4fb58b" strokeWidth="2" />
      <text x="690" y="478" textAnchor="middle" fontSize="22" letterSpacing="6" fill="#c9f5e2">SUPABASE POSTGRES</text>
      <g stroke="#6fdcae" strokeWidth="2" strokeDasharray="6 6" opacity=".6">
        <path d="M150,96 V160" /><path d="M490,96 V160" /><path d="M850,96 V160" /><path d="M1210,96 V160" />
      </g>
      <g stroke="#4fb58b" strokeWidth="3">
        <path d="M490,380 V440" /><path d="M850,380 V440" /><path d="M1210,380 V440" />
      </g>
      <rect x="50" y="160" width="200" height="220" rx="16" fill="#0f2a21" stroke="#6fdcae" strokeWidth="3" />
      <text x="150" y="225" textAnchor="middle" fontSize="28" fontWeight="bold" fill="#c9f5e2">SOURCES</text>
      <text x="150" y="265" textAnchor="middle" fontSize="18" fill="#9fd9c0">second-hand</text>
      <text x="150" y="290" textAnchor="middle" fontSize="18" fill="#9fd9c0">marketplace</text>
      <text x="150" y="340" textAnchor="middle" fontSize="18" fill="#4fb58b">Python · Deno/TS</text>
      <rect x="370" y="160" width="240" height="220" rx="16" fill="#0f2a21" stroke="#d99a6c" strokeWidth="3" />
      <text x="490" y="215" textAnchor="middle" fontSize="30" fontWeight="bold" fill="#d99a6c">BRONZE</text>
      <text x="490" y="250" textAnchor="middle" fontSize="20" fill="#9fd9c0">raw</text>
      <rect x="415" y="285" width="150" height="14" rx="7" fill="#d99a6c" opacity="0.9" />
      <rect x="435" y="313" width="110" height="14" rx="7" fill="#d99a6c" opacity="0.7" />
      <rect x="425" y="341" width="130" height="14" rx="7" fill="#d99a6c" opacity="0.5" />
      <rect x="730" y="160" width="240" height="220" rx="16" fill="#0f2a21" stroke="#c3ced6" strokeWidth="3" />
      <text x="850" y="215" textAnchor="middle" fontSize="30" fontWeight="bold" fill="#c3ced6">SILVER</text>
      <text x="850" y="250" textAnchor="middle" fontSize="20" fill="#9fd9c0">cleaned · tested</text>
      <rect x="775" y="285" width="150" height="14" rx="7" fill="#c3ced6" opacity="0.9" />
      <rect x="795" y="313" width="110" height="14" rx="7" fill="#c3ced6" opacity="0.7" />
      <rect x="785" y="341" width="130" height="14" rx="7" fill="#c3ced6" opacity="0.5" />
      <rect x="1090" y="160" width="240" height="220" rx="16" fill="#0f2a21" stroke="#ecc95f" strokeWidth="3" />
      <text x="1210" y="215" textAnchor="middle" fontSize="30" fontWeight="bold" fill="#ecc95f">GOLD</text>
      <text x="1210" y="250" textAnchor="middle" fontSize="20" fill="#9fd9c0">business-ready</text>
      <rect x="1135" y="285" width="150" height="14" rx="7" fill="#ecc95f" opacity="0.9" />
      <rect x="1155" y="313" width="110" height="14" rx="7" fill="#ecc95f" opacity="0.7" />
      <rect x="1145" y="341" width="130" height="14" rx="7" fill="#ecc95f" opacity="0.5" />
      <path d="M258,270 H362" stroke="#6fdcae" strokeWidth="4" markerEnd="url(#ecoar)" />
      <text x="310" y="250" textAnchor="middle" fontSize="20" fill="#c9f5e2">Airbyte</text>
      <path d="M618,270 H722" stroke="#6fdcae" strokeWidth="4" markerEnd="url(#ecoar)" />
      <text x="670" y="250" textAnchor="middle" fontSize="20" fill="#c9f5e2">dbt</text>
      <text x="670" y="305" textAnchor="middle" fontSize="18" fill="#6fdcae">✓ tests</text>
      <path d="M978,270 H1082" stroke="#6fdcae" strokeWidth="4" markerEnd="url(#ecoar)" />
      <text x="1030" y="250" textAnchor="middle" fontSize="20" fill="#c9f5e2">dbt</text>
      <text x="1030" y="305" textAnchor="middle" fontSize="18" fill="#6fdcae">✓ tests</text>
    </svg>
  );
}

export function ForecastCover() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 560" fontFamily="DejaVu Sans Mono, monospace">
      <defs>
        <linearGradient id="fcbg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14382c" /><stop offset="1" stopColor="#0c1f19" />
        </linearGradient>
        <linearGradient id="fcarea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6fdcae" stopOpacity=".3" /><stop offset="1" stopColor="#6fdcae" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1400" height="560" rx="28" fill="url(#fcbg)" />
      <rect x="50" y="40" width="1280" height="56" rx="28" fill="#1f5a45" stroke="#6fdcae" strokeWidth="2" />
      <text x="690" y="76" textAnchor="middle" fontSize="22" letterSpacing="4" fill="#c9f5e2" fontWeight="bold">
        ● IN PRODUCTION · 1,000+ IOT METER SERIES
      </text>
      <rect x="50" y="130" width="1280" height="400" rx="20" fill="#0f2a21" stroke="#2c6b53" strokeWidth="2" />
      <g stroke="#2c6b53" strokeWidth="1">
        <line x1="110" y1="480" x2="1270" y2="480" /><line x1="110" y1="380" x2="1270" y2="380" /><line x1="110" y1="280" x2="1270" y2="280" />
      </g>
      <path d="M110,430 C250,390 320,310 430,310 C540,310 620,390 730,380 C840,370 900,250 1010,240 C1120,230 1200,280 1270,270 V510 H110 Z" fill="url(#fcarea)" />
      <path d="M110,390 C250,350 320,350 430,330 C540,310 620,350 730,340 C840,330 900,280 1010,270 C1120,260 1200,300 1270,290" fill="none" stroke="#9fd9c0" strokeWidth="2" strokeDasharray="6 6" opacity=".6" />
      <path d="M110,430 C250,390 320,310 430,310 C540,310 620,390 730,380 C840,370 900,250 1010,240 C1120,230 1200,280 1270,270" fill="none" stroke="#6fdcae" strokeWidth="6" strokeLinecap="round" />
      <text x="110" y="190" fontSize="22" fill="#9fd9c0">hourly consumption · 60-day forecast</text>
    </svg>
  );
}

export function GovernanceCover() {
  return (
    <svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="govBg" cx="50%" cy="22%" r="85%">
          <stop offset="0%" stopColor="#1b4536" /><stop offset="100%" stopColor="#0d1f18" />
        </radialGradient>
      </defs>
      <rect width="400" height="240" fill="url(#govBg)" />
      <g fontFamily="ui-monospace,monospace" fontSize="10">
        <g>
          <path d="M38 42 H92 L100 52 H162 V90 H38 Z" fill="#123020" stroke="#8be3ba" strokeWidth="2" />
          <circle cx="148" cy="36" r="9" fill="#0d1f18" stroke="#8be3ba" strokeWidth="2" />
          <circle cx="148" cy="36" r="2.6" fill="#8be3ba" />
          <text x="100" y="76" fill="#eaf4ef" textAnchor="middle">skill-a</text>
        </g>
        <g>
          <path d="M138 42 H192 L200 52 H262 V90 H138 Z" fill="#123020" stroke="#8be3ba" strokeWidth="2" opacity="0.8" />
          <circle cx="248" cy="36" r="9" fill="#0d1f18" stroke="#8be3ba" strokeWidth="2" opacity="0.8" />
          <circle cx="248" cy="36" r="2.6" fill="#8be3ba" opacity="0.8" />
          <text x="200" y="76" fill="#eaf4ef" textAnchor="middle" opacity="0.85">skill-b</text>
        </g>
        <g>
          <path d="M238 42 H292 L300 52 H362 V90 H238 Z" fill="#123020" stroke="#8be3ba" strokeWidth="2" opacity="0.6" />
          <circle cx="348" cy="36" r="9" fill="#0d1f18" stroke="#8be3ba" strokeWidth="2" opacity="0.6" />
          <circle cx="348" cy="36" r="2.6" fill="#8be3ba" opacity="0.6" />
          <text x="300" y="76" fill="#eaf4ef" textAnchor="middle" opacity="0.7">skill-c</text>
        </g>
      </g>
      <g stroke="#2f6b4d" strokeWidth="1.5" fill="none">
        <path d="M100 90 V110 H200 V128" />
        <path d="M200 90 V128" />
        <path d="M300 90 V110 H200 V128" />
      </g>
      <g transform="translate(200,150)">
        <path d="M0 -22 L19 -13 V5 C19 19 10 28 0 32 C-10 28 -19 19 -19 5 V-13 Z" fill="#0d1f18" stroke="#8be3ba" strokeWidth="2.5" />
        <path d="M-8 2 L-1 10 L9 -8" fill="none" stroke="#8be3ba" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <text x="200" y="200" fontFamily="ui-monospace,monospace" fontSize="9" fill="#8be3ba" textAnchor="middle" letterSpacing="0.6">
        OWNERSHIP GUARD
      </text>
      <g stroke="#2f6b4d" strokeWidth="1.5" fill="none">
        <path d="M200 182 V196 H109 V206" />
        <path d="M200 196 H291 V206" />
      </g>
      <g fontFamily="ui-monospace,monospace" fontSize="9">
        <rect x="20" y="206" width="178" height="26" rx="6" fill="#2a1414" stroke="#6b2c2c" />
        <text x="34" y="223" fill="#e8a2a2">✕ not owner, blocked</text>
        <rect x="202" y="206" width="178" height="26" rx="6" fill="#123020" stroke="#2f6b4d" />
        <text x="216" y="223" fill="#8be3ba">✓ owner, auto-merged</text>
      </g>
    </svg>
  );
}

export function DashboardCover() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 560" fontFamily="DejaVu Sans Mono, monospace">
      <defs>
        <linearGradient id="dbbg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14382c" /><stop offset="1" stopColor="#0c1f19" />
        </linearGradient>
      </defs>
      <rect width="1400" height="560" rx="28" fill="url(#dbbg)" />
      <rect x="50" y="40" width="1300" height="64" rx="16" fill="#1f5a45" stroke="#6fdcae" strokeWidth="2" />
      <text x="80" y="78" fontSize="24" fill="#c9f5e2" fontWeight="bold">Agent Dashboard</text>
      <text x="1320" y="78" textAnchor="end" fontSize="16" fill="#9fd9c0">Updated daily, 18 agents</text>

      <g fontSize="22" fontWeight="bold">
        <rect x="50" y="124" width="300" height="90" rx="12" fill="#0f2a21" stroke="#2c6b53" strokeWidth="2" />
        <text x="200" y="168" textAnchor="middle" fill="#c9f5e2">18</text>
        <text x="200" y="196" textAnchor="middle" fontSize="14" fontWeight="normal" fill="#9fd9c0">Total agents</text>

        <rect x="366" y="124" width="300" height="90" rx="12" fill="#0f2a21" stroke="#2c6b53" strokeWidth="2" />
        <text x="516" y="168" textAnchor="middle" fill="#6fdcae">18</text>
        <text x="516" y="196" textAnchor="middle" fontSize="14" fontWeight="normal" fill="#9fd9c0">Running OK</text>

        <rect x="682" y="124" width="300" height="90" rx="12" fill="#0f2a21" stroke="#2c6b53" strokeWidth="2" />
        <text x="832" y="168" textAnchor="middle" fill="#c9f5e2">0</text>
        <text x="832" y="196" textAnchor="middle" fontSize="14" fontWeight="normal" fill="#9fd9c0">Failed recently</text>

        <rect x="998" y="124" width="352" height="90" rx="12" fill="#1f5a45" stroke="#6fdcae" strokeWidth="2" />
        <text x="1174" y="168" textAnchor="middle" fill="#f3c969">1</text>
        <text x="1174" y="196" textAnchor="middle" fontSize="14" fontWeight="normal" fill="#c9f5e2">Needs attention</text>
      </g>

      <text x="50" y="254" fontSize="16" fill="#9fd9c0" letterSpacing="2">AGENTS</text>

      <g>
        <rect x="50" y="270" width="640" height="110" rx="12" fill="#0f2a21" stroke="#2c6b53" strokeWidth="2" />
        <text x="76" y="300" fontSize="17" fill="#c9f5e2" fontWeight="bold">Price Audit, Activated Products</text>
        <rect x="76" y="312" width="70" height="20" rx="10" fill="#123020" stroke="#4fb58b" strokeWidth="1" />
        <text x="111" y="326" fontSize="11" textAnchor="middle" fill="#9fd9c0">AUDIT</text>
        <circle cx="630" cy="300" r="5" fill="#6fdcae" />
        <text x="76" y="352" fontSize="13" fill="#9fd9c0">Needs attention: 1</text>
        <rect x="76" y="360" width="110" height="20" rx="10" fill="none" stroke="#2f6b4d" strokeWidth="1" />
        <text x="131" y="374" fontSize="11" textAnchor="middle" fill="#9fd9c0">Chat with agent</text>

        <rect x="710" y="270" width="640" height="110" rx="12" fill="#0f2a21" stroke="#2c6b53" strokeWidth="2" />
        <text x="736" y="300" fontSize="17" fill="#c9f5e2" fontWeight="bold">Feedback Triage</text>
        <rect x="736" y="312" width="70" height="20" rx="10" fill="#123020" stroke="#4fb58b" strokeWidth="1" />
        <text x="771" y="326" fontSize="11" textAnchor="middle" fill="#9fd9c0">AUDIT</text>
        <circle cx="1290" cy="300" r="5" fill="#6fdcae" />
        <text x="736" y="352" fontSize="13" fill="#9fd9c0">Needs attention: 0</text>
        <rect x="736" y="360" width="110" height="20" rx="10" fill="none" stroke="#2f6b4d" strokeWidth="1" />
        <text x="791" y="374" fontSize="11" textAnchor="middle" fill="#9fd9c0">Chat with agent</text>
      </g>

      <g>
        <rect x="50" y="398" width="1300" height="110" rx="12" fill="#1f5a45" stroke="#6fdcae" strokeWidth="2" />
        <circle cx="80" cy="424" r="5" fill="#f3c969" />
        <text x="100" y="430" fontSize="15" fill="#f3c969" fontWeight="bold">HIGH</text>
        <text x="80" y="456" fontSize="17" fill="#eafaf3" fontWeight="bold">Overpriced listing, item set above market price</text>
        <text x="80" y="480" fontSize="13" fill="#9fd9c0">Price Audit, Activated Products · flagged today</text>
        <rect x="80" y="488" width="110" height="20" rx="10" fill="none" stroke="#8be3ba" strokeWidth="1" />
        <text x="135" y="502" fontSize="11" textAnchor="middle" fill="#c9f5e2">Chat with agent</text>
      </g>
    </svg>
  );
}
