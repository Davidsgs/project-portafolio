// Noster Labs isotype (the "N" bars + the blue dot), from public/videos/loop-animado.svg.
// Same geometry as the video project (video/src/showcase/logoPaths.ts); viewBox crops to the mark.
export const ISOTYPE_VIEWBOX = '-8 -14 124 122';
export const BARS = { groupTransform: "translate(-2.5164064,6.8632881)", transform: "matrix(0.01340893,0,0,-0.01340893,-30.895303,127.45421)", fill: "#e6edf3", subpaths: ["M 2492,5703 c 3,-2383 4,-2511 21,-2568 76,-254 264,-446 512,-522 101,-31 307,-26 410,10 195,68 340,200 431,390 67,143 64,27 63,1982 v 1770 l -711,720 c -392,396 -716,722 -720,723 -5,2 -7,-1125 -6,-2505 z","m 3210,9673 c -315,-52 -559,-250 -658,-532 -37,-107 -39,-291 -4,-396 50,-150 83,-193 402,-528 194,-203 691,-732 1040,-1107 437,-468 549,-589 913,-978 192,-205 416,-445 500,-535 343,-368 866,-928 1087,-1162 130,-137 530,-563 889,-945 701,-745 696,-740 816,-821 351,-235 812,-247 1142,-29 323,213 468,571 343,847 -28,62 -77,112 -834,867 -808,805 -941,941 -2216,2281 -1027,1079 -2085,2185 -2475,2588 -263,273 -344,338 -493,396 -130,50 -332,74 -452,54 z","M 8260,6853 c 0,-1414 1,-1459 20,-1500 21,-47 1416,-1466 1435,-1460 7,3 10,464 10,1443 v 1439 l -23,85 c -38,145 -103,260 -214,382 -49,54 -1207,1068 -1220,1068 -4,0 -8,-656 -8,-1457 z"] };
export const ICON = { tx: 88.9814, ty: 11.5052, scale: 0.133378, r: 88.5 };

// The mark as an SVG string, for drawing into a canvas (fill colors overridable)
export function isotypeSvg(bars = '#e6edf3', dot = '#4da3ff', size = 600) {
  const paths = BARS.subpaths.map((d) => `<path d="${d}" fill="${bars}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${ISOTYPE_VIEWBOX}" width="${size}" height="${Math.round(size * 122 / 124)}"><g transform="${BARS.groupTransform}"><g transform="${BARS.transform}">${paths}</g></g><g transform="translate(${ICON.tx},${ICON.ty}) scale(${ICON.scale})"><circle r="${ICON.r}" fill="${dot}"/></g></svg>`;
}
