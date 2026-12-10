{
  const NS = 'http://www.w3.org/2000/svg';
  // stepped "pixel" ridge: integer heights on a 2-unit grid
  const ridge = (seed, base, amp) => {
    let d = 'M0 40V' + base;
    for (let x = 0; x <= 240; x += 2) {
      const y = Math.round(base - amp * (Math.sin(x / 26 + seed) * .7 + Math.sin(x / 11 + seed * 2) * .3));
      d += `V${y}H${x + 2}`;
    }
    return d + 'V40Z';
  };
  const r = document.getElementById('ridge');
  r.innerHTML = `<path d="${ridge(1.3, 22, 14)}" fill="#3d5f8a"/><path d="${ridge(2.7, 30, 9)}" fill="#22374f"/><path d="${ridge(4.1, 37, 4)}" fill="#0b1018"/>`;

  // pixel clouds: rows of rects, drawn twice so the drift loops seamlessly
  const cloud = (x, y, w, o) => [[0, w], [2, w - 6], [-2, w - 10]].map(([dy, ww], i) =>
    `<rect x="${x + i * 3}" y="${y + dy}" width="${ww}" height="2" opacity="${o}"/>`).join('');
  // faint, so they never fight the headline
  const set = [[6, 10, 30, .32], [62, 4, 22, .22], [104, 16, 36, .26], [168, 8, 26, .3], [205, 24, 20, .2], [30, 38, 18, .16], [150, 44, 24, .14]];
  const one = set.map(([x, y, w, o]) => cloud(x, y, w, o)).join('');
  document.getElementById('clouds').innerHTML = one + `<g transform="translate(240 0)">${one}</g>`;
}
