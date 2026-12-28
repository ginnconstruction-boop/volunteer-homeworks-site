// Positions come from each place's approximate latitude and longitude.
const places: [string, number, number, ("l" | "r")?, boolean?][] = [
  ["Hendersonville", 36.305, -86.62, "r", true], ["Gallatin", 36.388, -86.447], ["White House", 36.47, -86.651], ["Portland", 36.582, -86.516],
  ["Goodlettsville", 36.323, -86.713, "l"], ["Madison", 36.256, -86.714, "l"], ["Hermitage", 36.196, -86.622, "l"],
  ["Mt. Juliet", 36.2, -86.499], ["Lebanon", 36.208, -86.291], ["Nashville", 36.163, -86.781, "l"], ["Bellevue", 36.071, -86.935],
  ["Antioch", 36.06, -86.672], ["Brentwood", 36.033, -86.783, "l"], ["Franklin", 35.925, -86.869], ["Smyrna", 35.983, -86.519], ["Murfreesboro", 35.846, -86.39, "l"],
];
const x = (lon: number) => Math.round((lon + 87.03) * 760);
const y = (lat: number) => Math.round((36.64 - lat) * 940);

export function AreaMap() {
  return (
    <svg className="map" viewBox="20 20 650 760" role="img" aria-label="Map of towns served, from Portland in the north to Murfreesboro in the south, with Hendersonville marked as home base">
      {places.filter((p) => !p[4]).map(([n, a, b]) => <line key={n} x1={x(-86.62)} y1={y(36.305)} x2={x(b)} y2={y(a)} />)}
      {places.map(([n, a, b, side = "r", home]) => (
        <g key={n} className={home ? "home" : undefined}>
          <circle cx={x(b)} cy={y(a)} r={home ? 13 : 6} />
          <text x={x(b) + (side === "r" ? (home ? 20 : 12) : -12)} y={y(a) + 7} textAnchor={side === "r" ? "start" : "end"}>{n}</text>
        </g>
      ))}
    </svg>
  );
}
