// Shared flower drawing for the canvas-based decorations.
// [petal, petal-edge, centre]
export const PALETTE: [string, string, string][] = [
  ["#ff9f1c", "#e07a00", "#8a3b00"], // marigold
  ["#f7a8b8", "#e47892", "#7a1f3a"], // pink (burans)
  ["#ffffff", "#e9dfc9", "#d9a93a"], // jasmine
  ["#ffbf47", "#e39a14", "#8a3b00"], // yellow marigold
  ["#ff8fa3", "#e0607a", "#7a1f3a"], // rose
];

export function sprite(c: [string, string, string], petals: number): HTMLCanvasElement {
  const S = 96, cv = document.createElement("canvas");
  cv.width = cv.height = S;
  const g = cv.getContext("2d")!;
  g.translate(S / 2, S / 2);
  for (let i = 0; i < petals; i++) {
    g.save();
    g.rotate((i / petals) * Math.PI * 2);
    const grd = g.createRadialGradient(0, -S * 0.2, 2, 0, -S * 0.22, S * 0.28);
    grd.addColorStop(0, c[0]); grd.addColorStop(1, c[1]);
    g.fillStyle = grd;
    g.beginPath();
    g.ellipse(0, -S * 0.23, S * (petals > 6 ? 0.1 : 0.16), S * 0.26, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }
  g.fillStyle = c[2];
  g.beginPath(); g.arc(0, 0, S * 0.11, 0, Math.PI * 2); g.fill();
  g.fillStyle = "rgba(255,255,255,0.4)";
  g.beginPath(); g.arc(-S * 0.035, -S * 0.035, S * 0.045, 0, Math.PI * 2); g.fill();
  return cv;
}
