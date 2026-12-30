// Hand-drawn pictures for services and articles. Each is 400 by 300 and sits on a colored background set in globals.css.
const N = "#132740", D = "#0b1a2d", G = "#d9a441", W = "#fff", B = "#c08d3a", K = "#8f6522", L = "#b9c6d8", S = "#86a3c4", R = "#2c5282", E = "#5b7ba3", E2 = "#456489";

const plant = (x: number, y: number) => <g transform={`translate(${x} ${y})`}><path d="M0 0C-22-14-24-38-16-54-4-40 0-22 0 0ZM0 0C20-12 26-32 20-50 6-38 0-20 0 0ZM0 0C-6-28-2-52 4-68 12-46 8-22 0 0Z" fill={E} /><path d="M-17-4h34l-5 34h-24Z" fill={R} /></g>;
const boards = [0, 1, 2, 3, 4, 5, 6];

const art = {
  drywall: <>
    <path d="M150 62l16 26-12 18 22 24-9 20 20 22" fill="none" stroke={N} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M176 130l22-7M154 106l-18 5" stroke={N} strokeWidth="3" strokeLinecap="round" />
    <path d="M226 70h110v112H226Z" fill={W} /><path d="M236 84c30-10 58 6 90-4M236 112c26 8 60-8 90 2M236 142c34-8 56 8 90-2" stroke={L} strokeWidth="7" fill="none" strokeLinecap="round" />
    <g transform="rotate(-24 300 196)"><path d="M250 168h100v16H250Z" fill={L} /><path d="M286 184h28l-5 66h-18Z" fill={G} /></g>
    <path d="M62 206h76l-8 54H70Z" fill={N} /><path d="M56 198h88v14H56Z" fill={D} /><path d="M68 198c8-18 56-20 64 0Z" fill={W} />
  </>,
  door: <>
    <path d="M118 20h150v240H118Z" fill={W} /><path d="M132 34h122v226H132Z" fill={D} />
    <g transform="rotate(4 132 260)"><path d="M136 38h112v222H136Z" fill={R} /><path d="M152 56h34v74h-34ZM198 56h34v74h-34ZM152 148h34v88h-34ZM198 148h34v88h-34Z" fill="#214067" /><circle cx="236" cy="142" r="7" fill={G} /></g>
    <path d="M276 44l18-10M280 60h20M276 76l18 10" stroke={N} strokeWidth="5" strokeLinecap="round" />
    <g transform="rotate(32 326 210)"><path d="M320 150h12v56h-12Z" fill={L} /><path d="M314 206h24v50q-12 10-24 0Z" fill={G} /></g>
    {plant(68, 230)}
  </>,
  deck: <>
    <circle cx="330" cy="62" r="28" fill={G} /><path d="M0 196c60-50 120-30 170-10s150-40 230 4v80H0Z" fill={E} />
    {[40, 108, 176, 244, 312, 380].map((x) => <path key={x} d={`M${x - 5} 120h10v96h-10Z`} fill={W} />)}<path d="M20 112h360v13H20Z" fill={W} /><path d="M20 160h360v7H20Z" fill={W} />
    {boards.slice(0, 5).map((i) => <path key={i} d={`M${20 - i * 5} ${212 + i * 17}h${360 + i * 10}v14H${20 - i * 5}Z`} fill={i === 2 ? "#f2cd83" : i % 2 ? K : B} />)}
    <g transform="rotate(-10 250 232)"><path d="M190 226h150v14H190Z" fill="#f6dca4" /></g>
    <g transform="translate(118 168) rotate(18)"><path d="M0 0h50v24H0Z" fill={N} /><path d="M50 8h22v8H50Z" fill={L} /><path d="M6 24h18l-4 40H4Z" fill={G} /></g>
  </>,
  gate: <>
    <circle cx="72" cy="60" r="26" fill={G} /><path d="M0 206c70-40 130-12 200-14s130-20 200 8v70H0Z" fill={E} />
    {[4, 34, 64, 326, 356, 386].map((x) => <path key={x} d={`M${x} 118l12-14 12 14v142H${x}Z`} fill={W} />)}<path d="M0 144h100v12H0ZM0 218h100v12H0ZM322 144h78v12h-78ZM322 218h78v12h-78Z" fill={L} />
    <path d="M100 88h20v172h-20ZM298 88h20v172h-20Z" fill={N} />
    <g transform="rotate(6 122 120)">{[128, 160, 192, 224, 256].map((x) => <path key={x} d={`M${x} 112l12-14 12 14v128h-24Z`} fill={B} />)}<path d="M124 136h160v12H124ZM124 212h160v12H124Z" fill={K} /><path d="M126 214l150-76 5 10-150 76Z" fill={K} /></g>
    <path d="M292 60v22M282 74l10 10 10-10" stroke={R} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>,
  tub: <>
    {[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4, 5, 6, 7].map((c) => <path key={`${r}${c}`} d={`M${c * 50 + 2} ${r * 42 + 2}h46v38h-46Z`} fill={W} opacity={(r + c) % 3 ? 0.45 : 0.75} />))}
    <path d="M56 40v128M56 44h40" stroke={N} strokeWidth="8" fill="none" strokeLinecap="round" /><path d="M84 46h32l8 18H76Z" fill={N} /><path d="M86 76v18M100 74v24M114 76v18" stroke={S} strokeWidth="5" strokeLinecap="round" />
    <path d="M36 170h328v16H36Z" fill={W} /><path d="M48 186h304l-14 60q-4 14-20 14H82q-16 0-20-14Z" fill={W} /><path d="M48 186h304l-4 16H52Z" fill={L} />
    <path d="M36 167h210" stroke={G} strokeWidth="7" strokeLinecap="round" /><path d="M262 167h12M284 167h8M304 167h16" stroke={N} strokeWidth="6" strokeLinecap="round" />
    <g transform="rotate(-38 250 164)"><path d="M250 158h22l8 6-8 6h-22Z" fill={W} transform="rotate(180 262 164)" /><path d="M274 148h86v32h-86Z" fill={R} /><path d="M360 156h34v16h-34Z" fill={N} /><path d="M330 180h14v36h-14Z" fill={N} /></g>
  </>,
  shelf: <>
    <circle cx="112" cy="104" r="60" fill={G} /><circle cx="112" cy="104" r="49" fill={W} /><path d="M80 118l46-50M96 134l46-50" stroke={S} strokeWidth="8" strokeLinecap="round" opacity=".6" />
    <path d="M206 118h170v13H206ZM206 206h170v13H206Z" fill={B} /><path d="M224 131h9v20h-9ZM348 131h9v20h-9ZM224 219h9v20h-9ZM348 219h9v20h-9Z" fill={N} />
    <path d="M222 62h18v56h-18Z" fill={R} /><path d="M243 72h14v46h-14Z" fill={N} /><path d="M260 58h20v60h-20Z" fill={E} /><path d="M284 72l16-4 14 48-16 4Z" fill={G} />
    <g transform="translate(346 90) scale(.8)">{plant(0, 0)}</g>
    <path d="M226 180h44v26h-44Z" fill={W} /><path d="M286 168h30v38h-30Z" fill={S} /><path d="M330 184a14 14 0 1 1 28 0v22h-28Z" fill={R} />
    <g transform="rotate(-7 116 212)"><path d="M46 200h142v24H46Z" fill={N} /><path d="M98 205h36v14H98Z" fill="#f2cd83" /><circle cx="116" cy="212" r="5" fill={W} /></g>
  </>,
  tv: <>
    <path d="M84 36h232v136H84Z" fill={D} /><path d="M93 45h214v118H93Z" fill={S} /><path d="M93 163v-34l46-38 36 32 44-54 88 76v18Z" fill={N} opacity=".75" /><circle cx="140" cy="70" r="12" fill={G} />
    <path d="M194 172h12v40h-12Z" fill={W} opacity=".8" /><path d="M66 212h268v46H66Z" fill={B} /><path d="M66 212h268v8H66Z" fill={K} /><path d="M80 228h76v22H80ZM164 228h72v22h-72ZM244 228h76v22h-76Z" fill={K} opacity=".55" /><path d="M150 198h100v14H150Z" fill={N} />
    {plant(362, 228)}<g transform="translate(36 212) scale(.7)"><path d="M-12 0h24v66h-24Z" fill={N} /><path d="M-34-60h68L22 0h-44Z" fill={G} /></g>
  </>,
  keys: <>
    <path d="M40 150h112v110H40Z" fill={B} /><path d="M40 150h112v18H40Z" fill={K} /><path d="M86 150h20v40H86Z" fill={G} /><path d="M66 82h80v68H66Z" fill="#d6a654" /><path d="M66 82h80v12H66Z" fill={K} /><path d="M98 82h14v28H98Z" fill={G} />
    <path d="M190 36h150v224H190Z" fill={W} /><path d="M202 48h126v212H202Z" fill={N} /><circle cx="314" cy="158" r="8" fill={G} /><path d="M222 72h38v64h-38ZM270 72h38v64h-38Z" fill="#23446c" />
    <path d="M314 166v18" stroke={G} strokeWidth="4" /><circle cx="314" cy="198" r="13" fill="none" stroke={G} strokeWidth="7" /><path d="M314 211v38M314 232h13M314 244h10" stroke={G} strokeWidth="7" strokeLinecap="round" />
  </>,
  paint: <>
    <path d="M0 0h236v252H0Z" fill={R} /><path d="M236 0c12 40-10 70 2 110s-12 90 2 142h-20V0Z" fill={R} />
    <path d="M196 74h112v44H196Z" fill={W} /><path d="M196 74h112v14H196Z" fill={L} /><path d="M308 96h26v46h-54v26" stroke={N} strokeWidth="9" fill="none" strokeLinejoin="round" /><path d="M270 166h20v70q-10 8-20 0Z" fill={G} />
    <path d="M44 48h92v72H44Z" fill={W} opacity=".95" /><path d="M54 58h72v52H54Z" fill={S} /><path d="M54 110l26-28 18 18 12-10 16 20Z" fill={E} />
    <path d="M58 196h92l-8 64H66Z" fill={W} /><path d="M52 188h104v14H52Z" fill={L} /><path d="M66 188c14-14 62-14 78 0Z" fill={R} /><path d="M96 200v22a7 7 0 0 0 14 0v-22Z" fill={R} />
  </>,
  fan: <>
    <path d="M160 0h80v14h-80Z" fill={W} /><path d="M195 14h10v52h-10Z" fill={N} /><path d="M168 66h64v30q-32 18-64 0Z" fill={N} />
    <path d="M170 74L30 58q-14 14 0 26l140 6ZM230 74l140-16q14 14 0 26l-140 6Z" fill={B} /><path d="M178 92l-62 32q0 16 20 14l62-36ZM222 92l62 32q0 16-20 14l-62-36Z" fill={K} />
    <circle cx="200" cy="112" r="20" fill="#fff0c4" /><path d="M150 260l34-118h32l34 118Z" fill="#fff0c4" opacity=".5" />
    <path d="M22 34q20-18 44-14M378 34q-20-18-44-14" stroke={N} strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M70 204h260v56H70Z" fill={W} /><path d="M70 220h260v40H70Z" fill={N} /><path d="M88 190h84v24q-42 12-84 0ZM228 190h84v24q-42 12-84 0Z" fill={L} /><path d="M58 172h12v88H58ZM330 172h12v88h-12Z" fill={K} />
  </>,
  faucet: <>
    <path d="M112 24h176v96H112Z" fill={W} /><path d="M122 34h76v76h-76ZM202 34h76v76h-76Z" fill="#e3ebf5" /><path d="M122 110l30-34 24 22 22-12v24ZM202 110V92l30-20 46 38Z" fill={E} />
    <path d="M0 176h400v18H0Z" fill={W} /><path d="M0 194h400v106H0Z" fill={N} /><path d="M24 212h106v88H24ZM146 212h108v88H146ZM270 212h106v88H270Z" fill="#23446c" /><circle cx="118" cy="240" r="5" fill={G} /><circle cx="160" cy="240" r="5" fill={G} /><circle cx="284" cy="240" r="5" fill={G} />
    <path d="M140 176h120v8q0 12-14 12h-92q-14 0-14-12Z" fill={L} /><path d="M192 176v-46q0-26 24-26t24 26v10" stroke={D} strokeWidth="13" fill="none" strokeLinecap="round" /><path d="M176 170h32v8h-32Z" fill={D} /><path d="M168 146h20" stroke={D} strokeWidth="9" strokeLinecap="round" />
    <path d="M240 150q-9 13 0 17 9-4 0-17Z" fill={S} /><g transform="translate(330 146)">{plant(0, 0)}</g><path d="M52 138h20v38H52Z" fill={G} /><path d="M56 126h12v12H56Z" fill={N} />
  </>,
  toilet: <>
    <path d="M0 150h400v110H0Z" fill={W} opacity=".5" /><path d="M0 146h400v8H0Z" fill={W} />
    <path d="M150 66h112v84H150Z" fill={W} /><path d="M142 56h128v16H142Z" fill={L} /><path d="M160 84h22v8h-22Z" fill={N} /><path d="M142 150h132v14H142Z" fill={L} /><path d="M146 164h124q-2 46-36 56l6 40h-64l6-40q-34-10-36-56Z" fill={W} />
    <path d="M288 206v-18h26" stroke={N} strokeWidth="6" fill="none" /><circle cx="322" cy="188" r="9" fill={G} /><path d="M270 100q22 8 18 88" stroke={L} strokeWidth="6" fill="none" />
    <path d="M44 70h64v56H44Z" fill={W} /><path d="M52 78h48v40H52Z" fill={S} /><path d="M52 118l16-20 12 12 8-6 12 14Z" fill={E} /><path d="M330 66q14 14 0 28M344 56q24 24 0 48" stroke={N} strokeWidth="5" fill="none" strokeLinecap="round" />{plant(352, 230)}
  </>,
  list: <>
    <g transform="rotate(-5 180 150)"><path d="M92 36h180v226H92Z" fill={B} /><path d="M106 54h152v194H106Z" fill={W} /><path d="M148 24h68v28h-68Z" fill={N} />
      {[84, 124, 164, 204].map((y, i) => <g key={y}><path d={`M122 ${y}h20v20h-20Z`} fill={i < 2 ? G : L} /><path d={`M156 ${y + 4}h${i % 2 ? 64 : 84}v11h-${i % 2 ? 64 : 84}Z`} fill={i < 2 ? N : L} />{i < 2 ? <path d={`M126 ${y + 10}l5 6 9-12`} stroke={W} strokeWidth="4" fill="none" /> : null}</g>)}</g>
    <g transform="rotate(24 320 190)"><path d="M310 96h20v112h-20Z" fill={G} /><path d="M310 208h20l-10 24Z" fill={W} /><path d="M310 84h20v16h-20Z" fill={R} /></g>
  </>,
  seasons: <>
    <circle cx="64" cy="58" r="26" fill={G} /><path d="M118 140L216 62l98 78v120H118Z" fill={W} /><path d="M96 148L216 48l120 100-14 14L216 74 110 162Z" fill={N} /><path d="M194 188h46v72h-46Z" fill={R} /><path d="M138 170h38v38h-38ZM258 170h38v38h-38Z" fill={S} /><path d="M112 150h212v9H112Z" fill={L} /><path d="M316 158h8v102h-8Z" fill={L} />
    <path d="M44 170h12v90H44Z" fill={K} /><circle cx="50" cy="150" r="40" fill={E} /><circle cx="28" cy="176" r="24" fill={E2} /><path d="M356 176h10v84h-10Z" fill={K} /><circle cx="360" cy="160" r="32" fill={R} /><path d="M330 210q10-8 14 4-10 8-14-4ZM384 224q-12-6-14 6 10 8 14-6ZM96 226q10-8 14 4-10 8-14-4Z" fill={G} />
  </>,
  truck: <>
    <path d="M22 142h228v82H22Z" fill={N} /><path d="M22 142h228v12H22Z" fill="#23446c" /><path d="M250 118h62l38 48v58H250Z" fill={G} /><path d="M264 130h42l26 36h-68Z" fill="#e3ebf5" /><path d="M342 190h14v20h-14Z" fill={W} />
    <circle cx="88" cy="228" r="30" fill={D} /><circle cx="88" cy="228" r="12" fill={L} /><circle cx="294" cy="228" r="30" fill={D} /><circle cx="294" cy="228" r="12" fill={L} />
    <path d="M40 92h92q10 0 10 12v38H30v-38q0-12 10-12Z" fill={R} /><path d="M46 78h80v34H46Z" fill="#214067" /><path d="M150 88h48v54h-48Z" fill={B} /><path d="M150 88h48v9h-48Z" fill={K} /><g transform="rotate(14 214 100)"><path d="M206 44h16v98h-16Z" fill={W} /></g><path d="M222 142l8-46 12 46Z" fill={E} /><circle cx="178" cy="72" r="16" fill={E} /><path d="M162 70h32v18h-32Z" fill={W} />
  </>,
} as const;

export type SceneName = keyof typeof art;
/** Background color for each picture. The colors are set in globals.css. */
export const tone: Record<SceneName, "steel" | "cream" | "honey"> = {
  drywall: "honey", door: "honey", deck: "steel", gate: "steel", tub: "cream", shelf: "steel", tv: "honey", keys: "cream", paint: "cream", fan: "steel", faucet: "honey", toilet: "cream", list: "steel", seasons: "steel", truck: "honey",
};

export const serviceScene: Record<string, SceneName> = {
  "drywall-repair": "drywall", "door-trim-repair": "door", "deck-fence-gate-repair": "deck", "caulking-weatherproofing": "tub", "shelf-mirror-hardware-installation": "shelf", "tv-mounting": "tv",
  "rental-turnover-repairs": "keys", "junk-removal": "truck", "interior-painting": "paint", "ceiling-fan-light-replacement": "fan", "toilet-faucet-sink-replacement": "faucet",
};
export const postScene: Record<string, SceneName> = {
  "why-is-my-ceiling-fan-wobbling": "fan", "when-to-recaulk-a-tub": "tub", "drywall-cracks-when-to-worry": "drywall", "how-to-fix-a-sagging-gate": "gate", "why-is-my-door-sticking": "door", "repair-or-replace-deck-boards": "deck",
  "running-toilet-repair-or-replace": "toilet", "home-inspection-repair-list-what-first": "list", "small-repairs-that-save-money": "faucet", "middle-tennessee-home-maintenance-checklist": "seasons", "rental-turnover-repair-planning": "keys",
};

export function Scene({ name }: { name: SceneName }) {
  return <svg className="scene" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false"><path d="M-1600 260h3600v60h-3600Z" fill="#132740" opacity=".16" />{art[name]}</svg>;
}
