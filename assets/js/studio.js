(() => {
  const root = document,
    get = (s) => root.querySelector(s),
    page = get(".page"),
    bg = get(".scenery"),
    room = get(".room"),
    title = get(".titleart");

  let night = window.matchMedia("(prefers-color-scheme: dark)").matches,
    seed = 47;
  const green = getComputedStyle(page).getPropertyValue("--mint").trim();
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  // Draw at native pixel resolution. CSS scales the finished scene without smoothing.
  function painter(el) {
    const c = el.getContext("2d");
    c.clearRect(0, 0, el.width, el.height);
    function r(x, y, w, h, col) {
      c.fillStyle = col;
      c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    }
    function line(x1, y1, x2, y2, color, th = 1) {
      const n = Math.max(1, Math.abs(x2 - x1), Math.abs(y2 - y1));
      for (let i = 0; i <= n; i++)
        r(x1 + ((x2 - x1) * i) / n, y1 + ((y2 - y1) * i) / n, th, th, color);
    }
    function poly(p, col) {
      let ys = p.filter((_, i) => i % 2);
      for (let y = Math.min(...ys); y <= Math.max(...ys); y++) {
        const xs = [];
        for (let i = 0; i < p.length; i += 2) {
          const j = (i + 2) % p.length;
          if ((p[i + 1] <= y && p[j + 1] > y) || (p[j + 1] <= y && p[i + 1] > y))
            xs.push(Math.round(p[i] + ((p[j] - p[i]) * (y - p[i + 1])) / (p[j + 1] - p[i + 1])));
        }
        xs.sort((a, b) => a - b);
        for (let i = 0; i < xs.length - 1; i += 2) r(xs[i], y, xs[i + 1] - xs[i] + 1, 1, col);
      }
    }
    function dot(x, y, s, color) {
      for (let i = -s; i <= s; i++) {
        let d = Math.round(Math.sqrt(s * s - i * i));
        r(x - d, y + i, 2 * d + 1, 1, color);
      }
    }
    function box(x, y, w, h, color, border = "#192e42") {
      r(x, y, w, h, border);
      r(x + 1, y + 1, w - 2, h - 2, color);
    }
    return { r, line, poly, dot, box, c };
  }
  function letters() {
    const font = {
      J: [63, 63, 6, 6, 6, 54, 62, 28],
      i: [3, 0, 3, 3, 3, 3, 3, 3],
      n: [0, 0, 46, 63, 51, 51, 51, 51],
      y: [0, 0, 51, 51, 51, 51, 63, 31, 3, 62, 60],
      u: [0, 0, 51, 51, 51, 51, 63, 29],
      T: [255, 255, 24, 24, 24, 24, 24, 24],
      a: [0, 0, 62, 63, 3, 63, 51, 63],
      " ": [0],
    };
    const sizes = { J: 6, i: 2, n: 6, y: 6, u: 6, T: 8, a: 6, " ": 3 },
      text = "Jinyu Tian";
    title.width = Array.from(text).reduce((sum, a) => sum + sizes[a] + 1, 0) - 1;
    const { r } = painter(title);
    let x = 0;
    for (const a of text) {
      const w = sizes[a];
      font[a].forEach((row, y) => {
        for (let i = 0; i < w; i++)
          if (row & (1 << (w - i - 1))) r(x + i, y, 1, 1, night ? "#fff3db" : "#192e42");
      });
      x += w + 1;
    }
  }
  function skyline() {
    seed = 42;
    const bounds = get(".sky").getBoundingClientRect(),
      mobile = bounds.width <= 605;
    bg.width = mobile ? 235 : Math.max(492, Math.round(bounds.width / 2.48));
    bg.height = Math.max(155, Math.round((bg.width * bounds.height) / Math.max(bounds.width, 1)));
    const { r, line, poly, dot } = painter(bg),
      w = bg.width,
      h = bg.height,
      b = h - 10,
      cloud = night ? "#81749b66" : "#ffffffa6";
    for (let i = 0; i < 26; i++) {
      const x = random() * w - 30,
        y = random() * (h - 34),
        s = 3 + Math.floor(random() * 7);
      if ((x < w * 0.45 && y < h - 64) || (mobile && y < h * 0.5)) continue;
      poly(
        [
          x,
          y,
          x + s,
          y,
          x + s,
          y - 3,
          x + s * 2,
          y - 3,
          x + s * 2,
          y - 6,
          x + s * 4,
          y - 6,
          x + s * 4,
          y - 2,
          x + s * 5,
          y - 2,
          x + s * 5,
          y,
          x + s * 7,
          y,
          x + s * 7,
          y + 2,
          x,
          y + 2,
        ],
        cloud,
      );
    }
    for (let i = 0; i < (night ? 125 : 17); i++) {
      const x = random() * w,
        y = random() * (h - 27);
      if ((x < w * 0.56 || mobile) && y < h - (mobile ? 130 : 36)) continue;
      const col = night ? "#fff4bf" : "#ffffff";
      r(x, y, 1, 1, col);
      if (i % 5 === 0) {
        r(x - 2, y, 5, 1, col);
        r(x, y - 2, 1, 5, col);
      }
    }

    const far = night ? "#494664" : "#b3d7d7",
      mid = night ? "#313a5a" : "#78adba",
      near = night ? "#192d48" : "#427389",
      light = night ? "#ffda90" : "#ecf9e9",
      tree = night ? "#245261" : "#65ae98";
    function blocks(col, max) {
      for (let x = -1; x < w; ) {
        const bw = 4 + Math.floor(random() * 10),
          bh = 3 + Math.floor(random() * max);
        r(x, b - bh, bw, bh, col);
        r(x + 1, b - bh - 2, bw - 3, 2, col);
        if (random() < 0.32) r(x + 2, b - bh - 5, 1, 4, col);
        if (col !== far) {
          r(x, b - bh, 2, bh, near);
          for (let j = 2; j < bh - 1; j += 3)
            for (let k = 3; k < bw - 1; k += 3)
              if (random() > 0.48) r(x + k, b - bh + j, 2, 1, light);
        }
        x += bw + 1 + Math.floor(random() * 4);
      }
    }
    blocks(far, 15);
    const tx = mobile ? 26 : Math.round(w / 2) - 42,
      ty = b - 1;
    r(tx - 1, ty - 42, 2, 41, mid);
    r(tx, ty - 50, 1, 11, near);
    r(tx, ty - 51, 1, 2, "#d47262");
    for (let k = -1; k <= 1; k += 2) {
      line(tx, ty - 15, tx + k * 7, ty, near, 2);
      r(tx + k * 2, ty - 28, 1, 19, near);
    }
    for (const [yy, s] of [
      [-37, 2],
      [-27, 4],
      [-12, 6],
    ]) {
      dot(tx, ty + yy, s, near);
      dot(tx, ty + yy, s - 1, night ? "#f59b9b" : "#db817a");
      r(tx - s, ty + yy, s * 2 + 1, 1, light);
    }
    const u = tx + 25;
    poly([u - 6, b, u - 4, b - 33, u + 5, b - 33, u + 7, b], mid);
    r(u - 3, b - 31, 7, 4, far);
    r(u - 5, b - 23, 1, 20, light);
    poly([u + 10, b, u + 12, b - 34, u + 15, b - 42, u + 20, b - 44, u + 23, b], near);
    for (let j = 0; j < 8; j++) r(u + 12, b - 4 * j - 5, 9, 1, mid);
    blocks(mid, 9);
    for (let x = 0; x < w; x += 3) {
      let k = Math.floor(random() * 4);
      r(x, b - k, 4, k + 1, tree);
      r(x, b - k - 1, 2, 1, night ? "#427381" : "#a0d8a1");
    }
    r(0, b, w, 2, near);
    r(0, b + 2, w, 8, night ? "#294563" : "#91cdd0");
    for (let i = 0; i < 105; i++)
      r(random() * w, b + 2 + random() * 7, random() * 13 + 1, 1, [mid, near, light, tree][i % 4]);
  }
  function studio() {
    seed = 89;
    const { r, line, poly, dot, box } = painter(room),
      ink = "#192e42",
      dark = "#30475a",
      shadow = night ? "#526078" : "#85959a",
      tan = night ? "#a08b85" : "#dfc39c",
      milk = night ? "#d0b4a1" : "#fff2ce",
      white = night ? "#f6dcac" : "#fffbed",
      wood = "#b57052",
      orange = "#efa969",
      gold = "#ffce72",
      mint = green,
      teal = "#408e83",
      pine = "#23595d";
    const star = (x, y, col) => {
      r(x - 3, y, 7, 1, col);
      r(x, y - 3, 1, 7, col);
      r(x - 1, y - 1, 3, 3, col);
    };
    star(22, 61, teal);
    star(132, 22, night ? gold : teal);
    star(204, 83, night ? gold : pine);
    star(146, 50, white);
    dot(159, 32, 14, night ? "#fff0b9" : "#ffe09c");
    if (night) dot(154, 27, 12, "#313b60");
    r(137, 39, 31, 2, white);
    r(150, 43, 27, 1, white);
    r(9, 155, 198, 3, "#152f4740");
    r(17, 158, 184, 2, "#152f4720");
    box(17, 116, 10, 40, wood);
    r(19, 119, 3, 34, orange);
    box(120, 116, 10, 40, wood);
    box(12, 115, 132, 12, wood);
    r(13, 116, 130, 3, orange);
    r(15, 116, 129, 1, milk);
    r(19, 124, 111, 2, "#84474a");
    box(27, 127, 93, 5, "#734047");
    box(94, 128, 27, 27, tan);
    box(96, 130, 23, 10, wood);
    box(96, 141, 23, 12, wood);
    r(104, 133, 7, 2, ink);
    r(104, 144, 7, 2, ink);
    line(52, 133, 52, 145, ink, 2);
    line(52, 145, 65, 151, ink, 2);
    line(65, 151, 97, 151, ink, 2);
    for (let i = 0; i < 3; i++) {
      box(32 + i * 9, 138 - i * 2, 8, 18 + i * 2, [orange, mint, "#c76a5c"][i]);
      r(34 + i * 9, 141 - i * 2, 4, 2, white);
    }
    box(58, 96, 45, 9, shadow);
    box(48, 102, 68, 8, tan);
    r(50, 103, 64, 2, milk);
    box(31, 39, 97, 63, ink);
    box(33, 41, 93, 59, tan);
    r(34, 42, 90, 3, white);
    r(34, 44, 3, 51, milk);
    r(37, 97, 86, 2, shadow);
    r(122, 44, 3, 53, shadow);
    box(39, 46, 80, 46, dark);
    box(41, 48, 76, 42, afterHours ? "#163552" : "#7bc7cc");
    if (!afterHours) {
      r(42, 66, 74, 22, "#f6dea1");
      dot(96, 61, 8, "#fff5bb");
      r(49, 55, 15, 1, white);
      r(53, 53, 7, 2, white);
      r(84, 64, 26, 1, white);
      poly([42, 75, 57, 62, 62, 66, 69, 58, 85, 73, 100, 66, 115, 74, 115, 87, 42, 87], "#51839c");
      poly([60, 68, 69, 58, 76, 66, 70, 63, 67, 65, 66, 63], milk);
      poly([42, 69, 62, 76, 77, 72, 98, 79, 115, 68, 115, 88, 42, 88], pine);
      r(62, 79, 35, 10, "#65acaa");
      for (let i = 0; i < 18; i++) r(65 + random() * 25, 79 + random() * 8, 4, 1, milk);
      for (const x of [44, 48, 53, 58, 103, 109, 112]) {
        let sy = 72 + random() * 7;
        poly(
          [
            x,
            sy - 6,
            x - 5,
            sy + 6,
            x - 2,
            sy + 6,
            x - 6,
            87,
            x + 5,
            87,
            x + 2,
            sy + 6,
            x + 4,
            sy + 6,
          ],
          ink,
        );
      }
    } else {
      for (let j = 0; j < 6; j++) r(43, 52 + j * 6, 72, 1, "#204361");
      for (let i = 0; i < 17; i++) {
        const h = [6, 11, 8, 16, 20, 13, 7, 24, 28, 23, 15, 18, 9, 15, 10, 7, 5][i];
        for (let j = 0; j < h; j += 3) r(46 + 4 * i, 84 - j, 3, 2, j > 18 ? gold : mint);
      }
    }
    for (let i = 0; i < 9; i++) r(44 + i * 3, 94, 1, 3, shadow);
    r(110, 94, 6, 2, ink);
    r(111, 94, 4, 1, night ? gold : teal);
    box(49, 109, 58, 6, tan);
    r(50, 110, 56, 3, milk);
    for (let j = 0; j < 14; j++) r(51 + j * 4, 111, 3, 1, shadow);
    box(110, 111, 10, 4, milk);
    box(17, 101, 12, 14, milk);
    box(12, 104, 6, 8, milk);
    r(14, 106, 3, 4, dark);
    r(19, 103, 8, 2, wood);
    r(21, 108, 4, 3, teal);
    line(22, 97, 19, 94, white);
    line(19, 94, 22, 89, white);
    line(22, 89, 20, 86, white);
    for (let j = 0; j < 3; j++) {
      box(125 - j, 109 - j * 5, 23, 6, [mint, orange, milk][j]);
      r(130, 111 - j * 5, 15, 2, white);
    }
    seed = 235;
    for (let i = 0; i < 8; i++) {
      const dx = 122 + Math.floor(random() * 29),
        dy = 73 + Math.floor(random() * 17);
      line(135, 92, dx, dy, pine, 2);
      dot(dx, dy, 4, pine);
      dot(dx, dy - 1, 3, i % 2 ? teal : mint);
    }
    box(128, 89, 14, 10, wood);
    box(126, 87, 18, 5, orange);
    r(130, 92, 2, 6, orange);
    box(145, 102, 26, 7, dark);
    box(128, 107, 68, 48, ink);
    box(130, 109, 64, 44, dark);
    box(133, 111, 58, 8, tan);
    for (let j = 0; j < 7; j++) {
      dot(138 + j * 6, 114, 2, ink);
      r(138 + j * 6, 113, 1, 1, white);
    }
    r(185, 113, 3, 3, afterHours ? "#ff6945" : wood);
    box(133, 120, 58, 30, "#383942");
    for (let y = 121; y < 149; y += 2)
      for (let x = 134 + (y % 4); x < 190; x += 4) r(x, y, 2, 1, "#a79279");
    r(132, 154, 7, 3, ink);
    r(184, 154, 7, 3, ink);
    guitar();
    // Draw the ST body and three pickups upright, then rotate by nearest-neighbor sampling.
    function guitar() {
      const out = document.createElement("canvas");
      out.width = 60;
      out.height = 136;
      const g = painter(out);
      g.poly(
        [27, 81, 28, 22, 27, 8, 30, 1, 35, 1, 37, 5, 35, 10, 38, 12, 37, 16, 33, 20, 34, 81],
        ink,
      );
      g.poly([29, 74, 29, 19, 28, 8, 31, 2, 34, 2, 36, 5, 33, 10, 36, 13, 32, 20, 33, 74], orange);
      for (let i = 0; i < 6; i++) g.r(26, 5 + i * 2, 3, 1, ink);
      g.r(27, 20, 7, 57, ink);
      g.r(28, 21, 5, 56, "#764d40");
      g.r(28, 20, 5, 1, white);
      for (const y of [27, 33, 39, 44, 49, 53, 57, 61, 64, 67, 70, 73]) g.r(28, y, 5, 1, tan);
      for (const y of [36, 46, 55, 63, 72]) g.r(30, y, 1, 1, white);
      const body = [
        27, 75, 22, 77, 20, 74, 21, 64, 18, 62, 14, 63, 10, 70, 10, 78, 14, 89, 12, 96, 6, 105, 5,
        115, 7, 123, 13, 129, 22, 132, 37, 132, 47, 129, 54, 123, 55, 114, 53, 105, 47, 95, 46, 87,
        50, 80, 50, 75, 47, 71, 44, 71, 42, 78, 39, 80, 34, 77,
      ];
      for (let dx = -2; dx <= 2; dx++)
        for (let dy = -2; dy <= 2; dy++)
          g.poly(
            body.map((v, i) => v + (i % 2 ? dy : dx)),
            ink,
          );
      g.poly(body, teal);
      g.poly(
        body.map((v, i) => v + (i % 2 ? 0 : 1)),
        mint,
      );
      g.r(15, 127, 23, 2, teal);
      g.r(17, 129, 19, 2, teal);
      g.line(7, 107, 12, 99, white);
      g.r(7, 107, 1, 7, white);
      g.poly(
        [
          16, 68, 18, 67, 18, 76, 24, 80, 33, 80, 41, 84, 46, 78, 43, 91, 50, 105, 49, 118, 43, 120,
          36, 110, 36, 103, 23, 102, 17, 88,
        ],
        white,
      );
      g.r(27, 73, 7, 9, ink);
      g.r(28, 73, 5, 7, "#724936");
      for (let j = 0; j < 3; j++) {
        g.box(24, 84 + j * 7, 13, 4, tan);
        for (let i = 0; i < 5; i++) g.r(26 + i * 2, 85 + j * 7, 1, 1, ink);
      }
      g.box(24, 104, 13, 6, shadow);
      g.r(25, 105, 11, 2, white);
      for (let i = 0; i < 3; i++) {
        g.dot(40 + i * 2, 102 + i * 6, 2, shadow);
        g.dot(40 + i * 2, 101 + i * 6, 1, white);
      }
      g.line(35, 116, 37, 121, ink, 3);
      g.line(36, 116, 38, 120, milk);
      g.r(29, 21, 1, 86, "#fff9e480");
      g.r(32, 21, 1, 86, "#fff9e480");
      const pixels = g.c.getImageData(0, 0, 60, 136).data;
      for (let y = 11; y < 168; y++)
        for (let x = 125; x < 222; x++) {
          const u = Math.round(30 + (x - 159) * 0.957 + (y - 156) * 0.29),
            v = Math.round(134 - (x - 159) * 0.29 + (y - 156) * 0.957);
          if (u < 0 || u > 59 || v < 0 || v > 135) continue;
          const n = 4 * (v * 60 + u);
          if (pixels[n + 3])
            r(x, y, 1, 1, "rgb(" + pixels[n] + "," + pixels[n + 1] + "," + pixels[n + 2] + ")");
        }
    }
  }

  let afterHours = false;
  const sun =
    "M8 1H11V4H8ZM8 16H11V19H8ZM1 8H4V11H1ZM16 8H19V11H16ZM6 6H14V14H6ZM3 3H5V5H3ZM15 3H17V5H15ZM3 15H5V17H3ZM15 15H17V17H15Z";
  const moon = get(".theme path").getAttribute("d");
  const focus = get(".focus").textContent;
  function render() {
    page.classList.toggle("night", night);
    get(".theme").setAttribute("aria-pressed", String(night));
    get(".theme path").setAttribute("d", night ? sun : moon);
    get(".flag").textContent = afterHours ? "Back to work ↗" : "After hours ↗";
    get(".focus").textContent = afterHours ? "After hours · Rock guitarist" : focus;
    get(".intro").hidden = afterHours;
    get(".after").hidden = !afterHours;
    for (const s of [".switch", ".pick"]) get(s).setAttribute("aria-pressed", String(afterHours));
    letters();
    studio();
    skyline();
  }
  let workTheme = night;
  for (const s of [".switch", ".pick"])
    get(s).addEventListener("click", () => {
      if (!afterHours) workTheme = night;
      afterHours = !afterHours;
      night = afterHours || workTheme;
      render();
    });
  get(".theme").addEventListener("click", () => {
    night = !night;
    render();
  });
  render();
  const menu = get(".menu");
  const closeMenu = () => menu.setAttribute("aria-expanded", "false");
  menu.addEventListener("click", () => {
    menu.setAttribute("aria-expanded", String(menu.getAttribute("aria-expanded") !== "true"));
  });
  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target)) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      closeMenu();
      menu.focus();
    }
  });
  page.classList.add("ready");
  new ResizeObserver(skyline).observe(get(".sky"));
})();
