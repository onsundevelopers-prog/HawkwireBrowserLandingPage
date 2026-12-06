type Stops = [from: string, mid: string, to: string];

const palettes: Stops[] = [
  ["#D9DDD7", "#AFC3BA", "#6F938A"],
  ["#EFEFEB", "#D8DAD4", "#B6BCB7"],
  ["#C9D6CF", "#8FAFA5", "#4F7E74"],
  ["#7FA398", "#4E7A71", "#2C554E"],
  ["#E7DCD3", "#CBAA96", "#A8785B"],
  ["#DDDFDB", "#B9BFBA", "#7E8A86"],
  ["#CCD8D1", "#9DBBB1", "#5C8B80"],
  ["#C8B7A7", "#A9856B", "#7C5A43"],
  ["#E9E6E0", "#CFC7BC", "#A79886"],
  ["#D6DED9", "#A8C1B7", "#578078"],
  ["#8E9894", "#6B7672", "#454F4C"],
  ["#F0F0EC", "#DCDDD7", "#B9C2BB"],
  ["#D8CFC6", "#B99C86", "#8C664E"],
  ["#BFCFC7", "#88A79D", "#57796F"],
  ["#CBD3CE", "#A7B6AE", "#768780"],
  ["#E4E6E1", "#C6CDC7", "#97A39D"],
];

function tile([from, mid, to]: Stops, index: number): string {
  const contour = [
    "M0 232 C 120 206 206 258 322 224 S 442 212 480 232",
    "M0 176 C 132 200 216 150 330 182 S 430 196 480 172",
    "M0 264 C 110 244 214 286 328 258 S 440 250 480 266",
  ][index % 3];

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="300" viewBox="0 0 480 300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset=".56" stop-color="${mid}"/><stop offset="1" stop-color="${to}"/></linearGradient><radialGradient id="r" cx=".26" cy=".16" r=".92"><stop offset="0" stop-color="#ffffff" stop-opacity=".46"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient></defs><rect width="480" height="300" fill="url(#g)"/><rect width="480" height="300" fill="url(#r)"/><path d="${contour}" fill="none" stroke="#ffffff" stroke-opacity=".18" stroke-width="1.25"/></svg>`;

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/** A soft, photographic-free set of tiles for the hero horizon. */
export const heroTiles = palettes.map((stops, index) => tile(stops, index));
