/* Глазомер — задачи. Каждая gen() → { text, unit, h, draw, X0, impossible, steps:[[текст, формула]], explore(host) → {focus(i)}?, term, art } */
const SEG = { L: 50, R: 630 };
const sgn = v => v >= 0 ? "+" : "−";
const UNIT_TIMES = () => L("раз", "эсе", "×");
const UNIT_CM = () => L("см", "см", "cm");

function axisTicks(g, y, X) {
  for (let i = 0; i <= 10; i++) {
    const tt = i / 10, x = X(tt), major = i === 0 || i === 10 || i === 5;
    g.strokeStyle = major ? NEON : tint(.45); g.lineWidth = major ? 2 : 1.2;
    g.beginPath(); g.moveTo(x, y - (major ? 12 : 7)); g.lineTo(x, y + (major ? 12 : 7)); g.stroke();
    if (!major) txt(g, fmt(tt, 1), x, y + 38, { size: 18, c: DIM });
  }
  txt(g, "0", X(0), y + 42, { size: 26, c: WHITE }); txt(g, "1", X(1), y + 42, { size: 26, c: WHITE }); txt(g, "½", X(.5), y + 42, { size: 26, c: MUTED });
}

const RANDOM_TASKS = {
  segment: { topic: "eye", name: () => L("Точка на отрезке", "Кесиндидеги чекит", "Point on a segment"), gen(lv = 2) {
    const p = lv === 1 ? rint(1, 9) / 10 : lv === 2 ? rint(1, 19) / 20 : rnd(0.04, 0.96), X = v => SEG.L + v * (SEG.R - SEG.L);
    const base = (g, y) => {
      glow(g, NEON, 10); g.strokeStyle = NEON; g.lineWidth = 2; g.beginPath(); g.moveTo(SEG.L, y); g.lineTo(SEG.R, y); g.stroke();
      [SEG.L, SEG.R].forEach(x => { g.beginPath(); g.moveTo(x, y - 12); g.lineTo(x, y + 12); g.stroke(); }); noGlow(g);
      txt(g, "0", SEG.L, y + 44, { size: 26 }); txt(g, "1", SEG.R, y + 44, { size: 26 });
    };
    const q = v => [L("первой", "биринчи", "first"), L("второй", "экинчи", "second"), L("третьей", "үчүнчү", "third"), L("четвёртой", "төртүнчү", "fourth")][Math.min(3, Math.floor(v * 4))];
    return { text: L("Где на отрезке от 0 до 1 стоит точка?", "0дөн 1ге чейинки кесиндиде чекит кайда турат?", "Where on the segment from 0 to 1 is the point?"), unit: "", h: 140,
      draw(g, ans) { base(g, 70); dot(g, X(p), 70, 8, WHITE, 16);
        if (ans != null && Number.isFinite(ans)) { const ax = X(Math.max(0, Math.min(1, ans))); g.strokeStyle = AMBER; g.lineWidth = 2.5; g.beginPath(); g.moveTo(ax, 44); g.lineTo(ax, 96); g.stroke(); txt(g, t("you"), ax, 34, { c: AMBER, size: 22 }); } },
      X0: p, impossible: x => x < 0 || x > 1, term: TERM().segment,
      steps: [
        [L("Ответ — какая доля отрезка лежит от 0 до точки.", "Жооп — кесиндинин 0дөн чекитке чейинки үлүшү.", "The answer is the fraction of the segment from 0 to the point."), L("x = (расстояние от 0) ÷ (длина отрезка)", "x = (0дөн аралык) ÷ (кесиндинин узундугу)", "x = (distance from 0) ÷ (segment length)")],
        [L("Сначала найдите глазами середину, потом четверти — это опоры.", "Адегенде көз менен ортосун, анан чейректерди табыңыз — булар таянычтар.", "First find the middle by eye, then the quarters — they are your anchors."), "¼ = 0,25   ½ = 0,5   ¾ = 0,75"],
        [L(`Точка была в ${q(p)} четверти. Уточняем внутри неё по десятым долям.`, `Чекит ${q(p)} чейректе болчу. Анын ичинде ондук үлүштөр менен тактайбыз.`, `The point was in the ${q(p)} quarter. Refine inside it using tenths.`), `x = ${fmt(p, 3)}`],
      ],
      explore(host) {
        const x = explorerShell(host, L("Подвигайте точку. Деления — десятые доли, пунктир — четверти.", "Чекитти жылдырыңыз. Бөлүктөр — ондук үлүштөр, пунктир — чейректер.", "Drag the point. Ticks are tenths, dashed lines are quarters."));
        let v = p, focus = -1;
        const draw = () => { const g = prep(x.el, 170), y = 96;
          [0.25, 0.75].forEach(tt => { g.setLineDash([4, 6]); g.strokeStyle = focus === 1 ? AMBER : DIM; g.lineWidth = focus === 1 ? 2 : 1; g.beginPath(); g.moveTo(X(tt), 30); g.lineTo(X(tt), y); g.stroke(); g.setLineDash([]); txt(g, tt === .25 ? "¼" : "¾", X(tt), 24, { size: 22, c: focus === 1 ? AMBER : MUTED }); });
          glow(g, NEON, 8); g.strokeStyle = NEON; g.lineWidth = 2; g.beginPath(); g.moveTo(SEG.L, y); g.lineTo(SEG.R, y); g.stroke(); noGlow(g);
          g.fillStyle = focus === 0 ? ambT(.35) : tint(.14); g.fillRect(SEG.L, y - 5, X(v) - SEG.L, 10);
          axisTicks(g, y, X);
          if (focus === 2) { const a = Math.floor(v * 4) / 4; g.fillStyle = ambT(.18); g.fillRect(X(a), y - 22, X(a + .25) - X(a), 44); }
          dot(g, X(v), y, 11, WHITE, 20); txt(g, fmt(v, 2), X(v), y - 26, { size: 26, c: WHITE, w: 500 });
          x.cap.innerHTML = L(`Точка на <b>${fmt(v, 2)}</b> — в ${q(v)} четверти.`, `Чекит <b>${fmt(v, 2)}</b> — ${q(v)} чейректе.`, `The point is at <b>${fmt(v, 2)}</b> — in the ${q(v)} quarter.`);
        };
        draggable(x.el, () => [{ x: X(v), y: 96, id: 0 }], (id, mx) => { v = Math.max(0, Math.min(1, (mx - SEG.L) / (SEG.R - SEG.L))); draw(); });
        draw(); return { focus(i) { focus = i; if (i === 2) v = p; draw(); } };
      } };
  }},

  angle: { topic: "eye", name: () => L("Угол", "Бурч", "Angle"), gen(lv = 2) {
    const deg = lv === 1 ? 15 * rint(1, 11) : lv === 2 ? 5 * rint(3, 33) : rint(12, 168), rot = rnd(0, 360), cx = 340, cy = 150, Lr = 125;
    const ray = (g, a, c, lw = 2, gl = true) => { if (gl) glow(g, c, 10); g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Lr * Math.cos(a), cy - Lr * Math.sin(a)); g.stroke(); noGlow(g); };
    const nearOf = a => [45, 90, 135, 180].reduce((b, k) => Math.abs(k - a) < Math.abs(b - a) ? k : b, 45), near = nearOf(deg), diff = deg - near;
    return { text: L("Сколько градусов в этом угле?", "Бул бурчта канча градус бар?", "How many degrees is this angle?"), unit: "°", h: 300,
      draw(g, ans) { const a1 = rot * Math.PI / 180, a2 = (rot + deg) * Math.PI / 180;
        g.fillStyle = tint(.08); g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, 60, -a2, -a1); g.closePath(); g.fill();
        ray(g, a1, NEON); ray(g, a2, NEON);
        if (ans != null && Number.isFinite(ans)) { const aa = a1 + Math.max(0, Math.min(180, ans)) * Math.PI / 180; g.setLineDash([6, 7]); ray(g, aa, AMBER, 2.5, false); g.setLineDash([]); txt(g, t("you"), cx + (Lr + 24) * Math.cos(aa), cy - (Lr + 24) * Math.sin(aa) + 8, { c: AMBER, size: 22 }); } },
      X0: deg, impossible: x => x <= 0 || x >= 180, term: TERM().angle,
      steps: [
        [L("Держите в голове ориентиры.", "Таянычтарды эсиңизде кармаңыз.", "Keep the reference angles in mind."), L("90° — прямой   45° — половина прямого   180° — прямая линия", "90° — тик бурч   45° — анын жарымы   180° — түз сызык", "90° — right angle   45° — half of it   180° — a straight line")],
        [L(`Ближайший ориентир — ${near}°. Угол больше или меньше и на сколько?`, `Эң жакын таяныч — ${near}°. Бурч чоңбу же кичинеби, канчага?`, `The nearest reference is ${near}°. Is the angle bigger or smaller, and by how much?`), `${deg}° = ${near}° ${sgn(diff)} ${Math.abs(diff)}°`],
        [L("Пунктир на рисунке — ваш ответ, голубые лучи — настоящий угол.", "Сүрөттөгү пунктир — сиздин жооп, көк нурлар — чыныгы бурч.", "The dashed ray is your answer; the blue rays are the real angle."), null],
      ],
      explore(host) {
        const x = explorerShell(host, L("Потяните белую точку — это конец луча. Транспортир показывает градусы.", "Ак чекитти тартыңыз — бул нурдун учу. Транспортир градустарды көрсөтөт.", "Drag the white dot — it's the end of the ray. The protractor shows degrees."));
        let a = deg, focus = -1; const ox = 340, oy = 250, R = 200;
        const draw = () => { const g = prep(x.el, 300);
          g.strokeStyle = tint(.25); g.lineWidth = 1; g.beginPath(); g.arc(ox, oy, R, Math.PI, 0); g.stroke();
          for (let k = 0; k <= 180; k += 5) { const r = k * Math.PI / 180, big = k % 30 === 0, mid = k % 10 === 0, l = big ? 16 : mid ? 10 : 5;
            g.strokeStyle = big ? NEON : tint(.4); g.lineWidth = big ? 1.6 : 1; g.beginPath(); g.moveTo(ox + R * Math.cos(r), oy - R * Math.sin(r)); g.lineTo(ox + (R - l) * Math.cos(r), oy - (R - l) * Math.sin(r)); g.stroke();
            if (big) txt(g, k, ox + (R + 26) * Math.cos(r), oy - (R + 26) * Math.sin(r) + 7, { size: 20, c: k % 90 === 0 ? WHITE : MUTED }); }
          if (focus === 0) [45, 90, 135].forEach(k => { const r = k * Math.PI / 180; g.setLineDash([5, 6]); g.strokeStyle = AMBER; g.lineWidth = 1.5; g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + R * Math.cos(r), oy - R * Math.sin(r)); g.stroke(); g.setLineDash([]); });
          const r = a * Math.PI / 180, n = nearOf(a), d = Math.round(a - n);
          if (focus === 1) { const rn = n * Math.PI / 180; g.setLineDash([5, 6]); g.strokeStyle = AMBER; g.lineWidth = 2; g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + R * Math.cos(rn), oy - R * Math.sin(rn)); g.stroke(); g.setLineDash([]);
            g.fillStyle = ambT(.25); g.beginPath(); g.moveTo(ox, oy); g.arc(ox, oy, R - 30, -Math.max(r, rn), -Math.min(r, rn)); g.closePath(); g.fill(); }
          g.fillStyle = tint(.12); g.beginPath(); g.moveTo(ox, oy); g.arc(ox, oy, R - 22, -r, 0); g.closePath(); g.fill();
          glow(g, NEON, 10); g.strokeStyle = NEON; g.lineWidth = 3; g.beginPath(); g.moveTo(ox + R, oy); g.lineTo(ox, oy); g.lineTo(ox + R * Math.cos(r), oy - R * Math.sin(r)); g.stroke(); noGlow(g);
          dot(g, ox + R * Math.cos(r), oy - R * Math.sin(r), 11, WHITE, 18);
          txt(g, Math.round(a) + "°", ox + 70 * Math.cos(r / 2), oy - 70 * Math.sin(r / 2) + 10, { size: 30, c: WHITE, w: 500 });
          x.cap.innerHTML = `<b>${Math.round(a)}°</b> = ${n}° ${sgn(d)} ${Math.abs(d)}°`;
        };
        draggable(x.el, () => { const r = a * Math.PI / 180; return [{ x: ox + R * Math.cos(r), y: oy - R * Math.sin(r), id: 0 }]; }, (id, mx, my) => { a = Math.max(1, Math.min(179, Math.atan2(oy - my, mx - ox) * 180 / Math.PI)); draw(); });
        draw(); return { focus(i) { focus = i; if (i >= 1) a = deg; draw(); } };
      } };
  }},

  area: { topic: "eye", name: () => L("Площадь фигуры", "Фигуранын аянты", "Area of a shape"), gen(lv = 2) {
    const rw = rint(34, 52), rh = rint(22, 34), cx = 400, cy = 165; let pts, area, curve;
    if (lv === 1 || (lv === 2 && rand() < 0.5)) {
      const n = lv === 1 ? rint(4, 5) : rint(5, 8), base = shuffle(Array.from({ length: n }, (_, i) => i)).map(i => (i + rnd(0.15, 0.85)) / n * 2 * Math.PI).sort((a, b) => a - b);
      pts = base.map(tt => { const r = rnd(55, 125); return [cx + r * Math.cos(tt), cy + r * Math.sin(tt)]; });
      area = Math.abs(pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2; curve = false;
    } else {
      const R = rnd(70, 105), a = rnd(0.12, 0.32), k = rint(3, 6), ph = rnd(0, 6.28);
      pts = Array.from({ length: 240 }, (_, i) => { const tt = i / 240 * 2 * Math.PI, r = R * (1 + a * Math.sin(k * tt + ph)); return [cx + r * Math.cos(tt), cy + r * Math.sin(tt)]; });
      area = Math.PI * R * R * (1 + a * a / 2); curve = true;
    }
    const X0 = area / (rw * rh);
    const base = (g, hiUnit) => {
      g.fillStyle = hiUnit ? ambT(.4) : INK3 + ".10)"; g.fillRect(36, 36, rw, rh);
      g.strokeStyle = hiUnit ? AMBER : WHITE; g.lineWidth = 1.5; glow(g, WHITE, 8); g.strokeRect(36, 36, rw, rh); noGlow(g);
      txt(g, "= 1", 36 + rw + 12, 36 + rh / 2 + 8, { align: "left", size: 24, c: WHITE });
      glow(g, NEON, 12); poly(g, pts, NEON, tint(.10)); noGlow(g);
    };
    return { text: L(`Во сколько раз площадь ${curve ? "фигуры" : "многоугольника"} больше площади маленького прямоугольника?`, `${curve ? "Фигуранын" : "Көп бурчтуктун"} аянты кичине тик бурчтуктун аянтынан канча эсе чоң?`, `How many times bigger is the area of the ${curve ? "shape" : "polygon"} than the small rectangle?`), unit: UNIT_TIMES(), h: 330,
      draw: g => base(g), X0, impossible: x => x <= 0, term: TERM().area,
      steps: [
        [L("Маленький прямоугольник — единица измерения. Вопрос: сколько таких «плиток» поместится в фигуру?", "Кичине тик бурчтук — өлчөө бирдиги. Суроо: фигурага мындай «плиткадан» канчасы батат?", "The small rectangle is the unit. The question: how many such “tiles” fit into the shape?"), null],
        [L("Уложите плитки рядами: целые считаем за 1, обрезанные — примерно за ½.", "Плиткаларды катар-катар коюңуз: бүтүнүн 1 деп, кесилгенин болжол менен ½ деп эсептейбиз.", "Lay the tiles in rows: count whole ones as 1, cut ones as about ½."), L("S ≈ целые + ½ · обрезанные", "S ≈ бүтүндөр + ½ · кесилгендер", "S ≈ whole + ½ · cut")],
        [curve ? L("Точно площадь кривой фигуры считается по формуле.", "Ийри фигуранын аянты так формула менен эсептелет.", "The exact area of the curved shape comes from a formula.") : L("Точно площадь многоугольника считается по координатам вершин (формула шнурков).", "Көп бурчтуктун аянты так чокуларынын координаталары боюнча эсептелет (боо формуласы).", "The exact area of the polygon comes from its vertex coordinates (shoelace formula)."), curve ? `S = πR²(1 + a²⁄2) ≈ ${Math.round(area)}` : `S ≈ ${Math.round(area)}`],
        [L("Делим на площадь прямоугольника.", "Тик бурчтуктун аянтына бөлөбүз.", "Divide by the rectangle's area."), `${Math.round(area)} ÷ (${rw}·${rh}) ≈ ${fmt(X0, 2)}`],
      ],
      explore(host) {
        const x = explorerShell(host, L("Двигайте ползунок — плитки ложатся на фигуру рядами.", "Сыдырманы жылдырыңыз — плиткалар фигурага катар-катар жатат.", "Move the slider — tiles cover the shape row by row."));
        const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), x1 = Math.max(...xs), y1 = Math.max(...ys), C = [];
        for (let yy = y0; yy < y1; yy += rh) for (let xx = x0; xx < x1; xx += rw) {
          const ins = [[xx, yy], [xx + rw, yy], [xx, yy + rh], [xx + rw, yy + rh], [xx + rw / 2, yy + rh / 2]].filter(c => inPoly(c[0], c[1], pts)).length;
          if (ins) C.push({ x: xx, y: yy, full: ins === 5 });
        }
        let show = 0, focus = -1, sl;
        const draw = () => { const g = prep(x.el, 330); base(g, focus === 0);
          const k = Math.round(show * C.length), part = C.slice(0, k);
          g.save(); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.clip();
          part.forEach(c => { g.fillStyle = c.full ? tint(.32) : ambT(.28); g.fillRect(c.x + 1, c.y + 1, rw - 2, rh - 2); }); g.restore();
          part.forEach(c => { g.strokeStyle = c.full ? tint(.9) : ambT(.7); g.lineWidth = 1; g.strokeRect(c.x + .5, c.y + .5, rw - 1, rh - 1); });
          glow(g, NEON, 10); poly(g, pts, NEON, null, 2.5); noGlow(g);
          const f = part.filter(c => c.full).length, h = part.length - f;
          x.cap.innerHTML = k ? `<span style="color:var(--neon)">■</span> ${f} + <span style="color:var(--amber)">■</span> ${h} × ½ ≈ <b>${fmt(f + h / 2, 1)}</b>${k === C.length ? ` · ${t("exactW")} <b>${fmt(X0, 2)}</b>` : ""}` : L("Сдвиньте ползунок вправо.", "Сыдырманы оңго жылдырыңыз.", "Move the slider to the right.");
        };
        sl = slider(x.sl, L("Плитки", "Плиткалар", "Tiles"), 0, 1, 0.01, 0, v => Math.round(v * 100) + "%", v => { show = v; draw(); });
        draw(); return { focus(i) { focus = i; show = i === 0 ? 0 : 1; sl.value = show; sl.dispatchEvent(new Event("input")); } };
      } };
  }},

  mass: { topic: "eye", name: () => L("Центр масс", "Масса борбору", "Centre of mass"), type: "point", gen(lv = 2) {
    const k = lv === 1 ? rint(3, 4) : lv === 2 ? rint(4, 7) : rint(6, 10), H = 360, pts = [];
    for (let i = 0; i < k; i++) pts.push([rnd(60, W - 60), rnd(40, H - 40)]);
    const cen = P => [P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length];
    const [cx, cy] = cen(pts);
    return { text: L(`Нажмите туда, где находится <b>центр масс</b> этих ${k} одинаковых точек.`, `Бул ${k} бирдей чекиттин <b>масса борбору</b> турган жерди басыңыз.`, `Tap where the <b>centre of mass</b> of these ${k} identical points is.`), h: H,
      draw(g, mark, show) { pts.forEach(p => dot(g, p[0], p[1], 6, WHITE, 12));
        if (show) { g.fillStyle = minT(.08); g.beginPath(); g.arc(cx, cy, 0.05 * W, 0, 7); g.fill(); glow(g, MINT, 10); g.strokeStyle = MINT; g.lineWidth = 1.5; g.setLineDash([4, 6]); g.beginPath(); g.arc(cx, cy, 0.05 * W, 0, 7); g.stroke(); g.setLineDash([]); g.lineWidth = 2.5; g.beginPath(); g.arc(cx, cy, 9, 0, 7); g.stroke(); noGlow(g); txt(g, t("exactW"), cx, cy - 44, { c: MINT, size: 22 }); }
        if (mark) { cross(g, mark[0], mark[1], AMBER); if (show) txt(g, t("you"), mark[0] + 26, mark[1] + 8, { c: AMBER, size: 22, align: "left" }); } },
      X0: [cx, cy], term: TERM().mass,
      steps: [
        [L("Центр масс одинаковых точек — это среднее их координат.", "Бирдей чекиттердин масса борбору — алардын координаталарынын орточосу.", "The centre of mass of identical points is the average of their coordinates."), "x = (x₁ + … + xₙ) ÷ n     y = (y₁ + … + yₙ) ÷ n"],
        [L("Приём: возьмите середину двух самых далёких точек и сдвиньте её к месту, где точек больше.", "Ыкма: эң алыскы эки чекиттин ортосун алып, аны чекиттер көп жакка жылдырыңыз.", "Trick: take the midpoint of the two farthest points and shift it towards where more points are."), null],
        [L("Зелёный кружок — ответ, светлая зона вокруг — «отлично» (до 5% ширины поля).", "Жашыл тегерек — жооп, айланасындагы ачык аймак — «эң жакшы» (талаанын туурасынын 5%на чейин).", "The green circle is the answer; the light zone around it is “excellent” (within 5% of the field width)."), null],
      ],
      explore(host) {
        const x = explorerShell(host, L("Перетаскивайте точки. Центр масс сразу едет туда, где точек больше.", "Чекиттерди сүйрөңүз. Масса борбору дароо чекиттер көп жакка жылат.", "Drag the points. The centre of mass moves towards where there are more points."));
        const P = pts.map(p => p.slice()); let focus = -1;
        const draw = () => { const g = prep(x.el, H); const [mx, my] = cen(P);
          if (focus === 1) { let best = [0, 1], bd = 0; P.forEach((a, i) => P.forEach((b, j) => { const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d > bd) { bd = d; best = [i, j]; } }));
            const [a, b] = best.map(i => P[i]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; g.strokeStyle = AMBER; g.lineWidth = 1.5; g.setLineDash([5, 6]); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); g.setLineDash([]); dot(g, m[0], m[1], 6, AMBER);
            g.strokeStyle = AMBER; g.lineWidth = 2; g.beginPath(); g.moveTo(...m); g.lineTo(mx, my); g.stroke(); }
          g.setLineDash([3, 6]); g.strokeStyle = minT(.35); g.lineWidth = 1; g.beginPath(); g.moveTo(mx, 0); g.lineTo(mx, H); g.moveTo(0, my); g.lineTo(W, my); g.stroke(); g.setLineDash([]);
          P.forEach(p => { g.strokeStyle = minT(.22); g.lineWidth = 1; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(mx, my); g.stroke(); });
          P.forEach(p => dot(g, p[0], p[1], 9, WHITE, 12));
          glow(g, MINT, 14); g.fillStyle = MINT; g.beginPath(); g.arc(mx, my, 8, 0, 7); g.fill(); g.strokeStyle = MINT; g.lineWidth = 2; g.beginPath(); g.arc(mx, my, 16, 0, 7); g.stroke(); noGlow(g);
          x.cap.innerHTML = L(`Центр масс — среднее ${P.length} точек по горизонтали и по вертикали (пунктир).`, `Масса борбору — ${P.length} чекиттин горизонталь жана вертикаль боюнча орточосу (пунктир).`, `The centre of mass is the average of ${P.length} points horizontally and vertically (dashed).`);
        };
        draggable(x.el, () => P.map((p, i) => ({ x: p[0], y: p[1], id: i })), (i, mx, my) => { P[i] = [Math.max(10, Math.min(W - 10, mx)), Math.max(10, Math.min(H - 10, my))]; draw(); });
        draw(); return { focus(i) { focus = i; draw(); } };
      } };
  }},

  triangle: { topic: "mind", name: () => L("Третья сторона треугольника", "Үч бурчтуктун үчүнчү жагы", "Third side of a triangle"), gen(lv = 2) {
    const A = lv === 1 ? rint(5, 12) : rint(5, 20), B = lv === 1 ? rint(5, 12) : rint(5, 20), D = lv === 1 ? pick([60, 90, 120]) : lv === 2 ? pick([30, 45, 60, 75, 90, 100, 110, 120, 135, 150]) : rint(20, 160);
    const side = (a, b, d) => Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(d * Math.PI / 180)), X0 = side(A, B, D);
    return { text: L(`Две стороны треугольника — <b>${A}</b> и <b>${B}</b> см, угол между ними <b>${D}°</b>. Какова третья сторона?`, `Үч бурчтуктун эки жагы — <b>${A}</b> жана <b>${B}</b> см, алардын ортосундагы бурч <b>${D}°</b>. Үчүнчү жагы канча?`, `Two sides of a triangle are <b>${A}</b> and <b>${B}</b> cm, the angle between them is <b>${D}°</b>. How long is the third side?`), unit: UNIT_CM(),
      X0, impossible: x => x <= Math.abs(A - B) || x >= A + B, term: TERM().triangle,
      steps: [
        [L("Здравый смысл: третья сторона длиннее разности и короче суммы двух других.", "Акыл-эс: үчүнчү жак калган экөөнүн айырмасынан узун, суммасынан кыска.", "Common sense: the third side is longer than the difference and shorter than the sum of the other two."), `${Math.abs(A - B)} < c < ${A + B}`],
        [L("Чем больше угол между сторонами, тем длиннее c. Точная формула — теорема косинусов.", "Жактардын ортосундагы бурч канча чоң болсо, c ошончо узун. Так формула — косинустар теоремасы.", "The bigger the angle, the longer c. The exact formula is the law of cosines."), "c² = a² + b² − 2ab·cos γ"],
        [L("Подставляем.", "Ордуна коебуз.", "Substitute."), `c² = ${A}² + ${B}² − 2·${A}·${B}·cos ${D}° ≈ ${fmt(X0 * X0, 1)}`],
        [L("Извлекаем корень.", "Тамырын чыгарабыз.", "Take the square root."), `c ≈ ${fmt(X0, 2)} ${UNIT_CM()}`],
      ],
      explore(host) {
        const x = explorerShell(host, L("Меняйте угол и стороны. При 90° это теорема Пифагора; при угле около 180° треугольник «складывается» и c ≈ a + b.", "Бурчту жана жактарды өзгөртүңүз. 90°та бул Пифагор теоремасы; 180°ка жакын бурчта үч бурчтук «бүктөлүп», c ≈ a + b болот.", "Change the angle and sides. At 90° it's Pythagoras; near 180° the triangle “folds” and c ≈ a + b."));
        let a = A, b = B, d = D, focus = -1; const S = [];
        const draw = () => { const g = prep(x.el, 320), r = d * Math.PI / 180;
          const p0 = [[0, 0], [a, 0], [b * Math.cos(r), b * Math.sin(r)]];
          const minX = Math.min(...p0.map(p => p[0])), maxX = Math.max(...p0.map(p => p[0])), maxY = Math.max(...p0.map(p => p[1]));
          const s = Math.min(520 / (maxX - minX || 1), 220 / (maxY || 1)), ox = 340 - (minX + maxX) / 2 * s, oy = 270, P = p0.map(p => [ox + p[0] * s, oy - p[1] * s]);
          if (focus === 0) { g.setLineDash([5, 6]); g.strokeStyle = ambT(.6); g.lineWidth = 1.5; g.beginPath(); g.arc(P[1][0], P[1][1], Math.abs(a - b) * s, 0, 7); g.stroke(); g.beginPath(); g.arc(P[1][0], P[1][1], (a + b) * s, Math.PI, 2 * Math.PI); g.stroke(); g.setLineDash([]); }
          poly(g, P, null, tint(.07));
          glow(g, NEON, 10); g.strokeStyle = NEON; g.lineWidth = 3; g.beginPath(); g.moveTo(...P[1]); g.lineTo(...P[0]); g.lineTo(...P[2]); g.stroke(); noGlow(g);
          glow(g, AMBER, 12); g.strokeStyle = AMBER; g.lineWidth = focus >= 2 ? 5 : 3; g.beginPath(); g.moveTo(...P[1]); g.lineTo(...P[2]); g.stroke(); noGlow(g);
          if (d === 90) { g.strokeStyle = MUTED; g.lineWidth = 1.5; g.strokeRect(P[0][0], P[0][1] - 18, 18, 18); } else { g.strokeStyle = focus === 1 ? AMBER : WHITE; g.lineWidth = focus === 1 ? 3 : 1.5; g.beginPath(); g.arc(P[0][0], P[0][1], 30, -r, 0); g.stroke(); }
          txt(g, "γ", P[0][0] + 46 * Math.cos(r / 2), P[0][1] - 46 * Math.sin(r / 2) + 8, { size: 24, c: WHITE });
          txt(g, `a = ${a}`, (P[0][0] + P[1][0]) / 2, oy + 34, { c: NEON, size: 24 });
          const mb = [(P[0][0] + P[2][0]) / 2, (P[0][1] + P[2][1]) / 2]; txt(g, `b = ${b}`, mb[0] - Math.sin(r) * 44, mb[1] - Math.cos(r) * 44 + 8, { c: NEON, size: 24 });
          const c = side(a, b, d), mc = [(P[1][0] + P[2][0]) / 2, (P[1][1] + P[2][1]) / 2]; txt(g, `c ≈ ${fmt(c, 1)}`, mc[0] + 18, mc[1], { c: AMBER, size: 26, w: 500, align: "left" });
          x.cap.innerHTML = `c = √(${a}² + ${b}² − 2·${a}·${b}·cos ${d}°) = <b>${fmt(c, 2)}</b>`;
        };
        S.push(slider(x.sl, L("Угол γ", "γ бурчу", "Angle γ"), 5, 175, 1, d, v => v + "°", v => { d = v; draw(); }));
        S.push(slider(x.sl, L("Сторона a", "a жагы", "Side a"), 3, 25, 1, a, v => v, v => { a = v; draw(); }));
        S.push(slider(x.sl, L("Сторона b", "b жагы", "Side b"), 3, 25, 1, b, v => v, v => { b = v; draw(); }));
        draw(); return { focus(i) { focus = i; a = A; b = B; d = D; [D, A, B].forEach((v, k) => { S[k].value = v; S[k].nextSibling.textContent = k ? v : v + "°"; }); draw(); } };
      } };
  }},

  cubic: { topic: "mind", name: () => L("Уравнение без формулы", "Формуласыз теңдеме", "Equation without a formula"), gen(lv = 2) {
    const N = lv === 1 ? rint(4, 40) : lv === 2 ? rint(4, 300) : rint(150, 360), root = n => { let x = Math.cbrt(n); for (let i = 0; i < 40; i++) x -= (x * x * x + x - n) / (3 * x * x + 1); return x; }, X0 = root(N);
    return { text: L(`Решите приближённо уравнение <b>x³ + x = ${N}</b>.`, `<b>x³ + x = ${N}</b> теңдемесин болжол менен чыгарыңыз.`, `Solve approximately: <b>x³ + x = ${N}</b>.`), unit: "",
      X0, impossible: x => x <= 0, term: TERM().cubic,
      steps: [
        [L("Когда x больше 2, слагаемое x очень мало рядом с x³ — им можно пренебречь.", "x 2ден чоң болгондо, x кошулуучусу x³ жанында абдан кичине — аны эске албаса болот.", "When x is above 2, the term x is tiny next to x³ — we can ignore it."), "x³ + x ≈ x³"],
        [L("Значит, x — это примерно кубический корень.", "Демек, x — болжол менен куб тамыры.", "So x is roughly the cube root."), `x ≈ ∛${N} ≈ ${fmt(Math.cbrt(N), 2)}`],
        [L("Настоящий корень чуть меньше (его находят численно, методом Ньютона).", "Чыныгы тамыр бир аз кичине (аны сандык жол менен, Ньютон ыкмасы менен табышат).", "The real root is a little smaller (found numerically, by Newton's method)."), `x ≈ ${fmt(X0, 3)}`],
      ],
      explore(host) {
        const x = explorerShell(host, L("Двигайте уровень N. Корень — где кривая y = x³ + x пересекает уровень. Пунктир — y = x³.", "N деңгээлин жылдырыңыз. Тамыр — y = x³ + x ийриси деңгээлди кесип өткөн жер. Пунктир — y = x³.", "Move the level N. The root is where the curve y = x³ + x crosses the level. Dashed: y = x³."));
        let n = N, focus = -1, sl;
        const draw = () => { const g = prep(x.el, 320), xm = 7.2, ym = 380, Lx = 60, R = 650, T = 20, B = 270, X = v => Lx + v / xm * (R - Lx), Y = v => B - v / ym * (B - T);
          for (let i = 1; i <= 7; i++) { g.strokeStyle = tint(.08); g.lineWidth = 1; g.beginPath(); g.moveTo(X(i), T); g.lineTo(X(i), B); g.stroke(); txt(g, i, X(i), B + 32, { size: 22 }); }
          [100, 200, 300].forEach(v => { g.strokeStyle = tint(.08); g.beginPath(); g.moveTo(Lx, Y(v)); g.lineTo(R, Y(v)); g.stroke(); txt(g, v, Lx - 10, Y(v) + 7, { size: 18, align: "right" }); });
          g.strokeStyle = MUTED; g.lineWidth = 1.5; g.beginPath(); g.moveTo(Lx, T); g.lineTo(Lx, B); g.lineTo(R, B); g.stroke();
          const curve = (f, c, lw, dash) => { g.save(); g.beginPath(); g.rect(Lx, T, R - Lx, B - T); g.clip(); if (dash) g.setLineDash(dash); g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); for (let v = 0; v <= xm; v += .03) { const yy = Y(f(v)); v ? g.lineTo(X(v), yy) : g.moveTo(X(v), yy); } g.stroke(); g.restore(); };
          curve(v => v ** 3, focus === 0 || focus === 1 ? AMBER : MUTED, focus === 0 || focus === 1 ? 2.5 : 1.5, [6, 6]); glow(g, NEON, 10); curve(v => v ** 3 + v, NEON, 3); noGlow(g);
          g.strokeStyle = AMBER; g.lineWidth = 2; g.beginPath(); g.moveTo(Lx, Y(n)); g.lineTo(R, Y(n)); g.stroke(); txt(g, "N = " + n, Lx + 10, Y(n) - 10, { c: AMBER, size: 22, align: "left" });
          const r = root(n), cb = Math.cbrt(n);
          if (focus === 1) dot(g, X(cb), Y(n), 7, AMBER);
          g.setLineDash([4, 5]); g.strokeStyle = WHITE; g.lineWidth = 1; g.beginPath(); g.moveTo(X(r), Y(n)); g.lineTo(X(r), B); g.stroke(); g.setLineDash([]);
          dot(g, X(r), Y(n), 9, WHITE); txt(g, "x ≈ " + fmt(r, 2), X(r) + 12, B - 10, { size: 22, c: WHITE, align: "left", w: 500 });
          x.cap.innerHTML = L(`Корень <b>${fmt(r, 3)}</b>, а ∛${n} = ${fmt(cb, 3)} — разница всего ${fmt(cb - r, 3)}.`, `Тамыр <b>${fmt(r, 3)}</b>, ал эми ∛${n} = ${fmt(cb, 3)} — айырмасы болгону ${fmt(cb - r, 3)}.`, `Root <b>${fmt(r, 3)}</b>, while ∛${n} = ${fmt(cb, 3)} — a difference of only ${fmt(cb - r, 3)}.`);
        };
        sl = slider(x.sl, "N", 4, 360, 1, n, v => v, v => { n = v; draw(); });
        draw(); return { focus(i) { focus = i; n = N; sl.value = N; sl.nextSibling.textContent = N; draw(); } };
      } };
  }},

  average: { topic: "mind", name: () => L("Среднее значение", "Орточо маани", "Average"), extraTime: 10, gen(lv = 2) {
    const cnt = lv === 1 ? 15 : lv === 2 ? 30 : 40, arr = Array.from({ length: cnt }, () => Math.round(10 + 990 * Math.pow(rand(), 2.2)));
    const mean = A => A.reduce((s, v) => s + v, 0) / A.length, X0 = mean(arr), mn = Math.min(...arr), mx = Math.max(...arr), sum = arr.reduce((s, v) => s + v, 0);
    return { text: L(`Каково среднее арифметическое этих ${cnt} чисел?`, `Бул ${cnt} сандын орточо арифметикалыгы канча?`, `What is the average of these ${cnt} numbers?`), numbers: arr.join(" "), unit: "",
      X0, impossible: x => x < mn || x > mx, term: TERM().average,
      steps: [
        [L("Ловушка: взять середину между самым маленьким и самым большим числом.", "Тузак: эң кичине жана эң чоң сандын ортосун алуу.", "The trap: taking the middle between the smallest and the largest number."), `(${mn} + ${mx}) ÷ 2 = ${fmt((mn + mx) / 2, 1)}`],
        [L("Но маленьких чисел здесь гораздо больше — они «перевешивают», и среднее сдвигается вниз.", "Бирок бул жерде кичине сандар алда канча көп — алар «басып кетет», орточо төмөн жылат.", "But there are many more small numbers — they “outweigh”, and the average shifts down."), null],
        [L("Точно: сумма всех чисел, делённая на их количество.", "Так: бардык сандардын суммасы, алардын санына бөлүнгөн.", "Exactly: the sum of all numbers divided by how many there are."), `${sum.toLocaleString(LOCALE())} ÷ ${cnt} = ${fmt(X0, 1)}`],
      ],
      explore(host) {
        const x = explorerShell(host, L("Среднее — точка равновесия. Числа — грузики на линейке, треугольник — опора. Перетащите грузики.", "Орточо — тең салмак чекити. Сандар — сызгычтагы жүктөр, үч бурчтук — таяныч. Жүктөрдү сүйрөңүз.", "The average is the balance point. Numbers are weights on a ruler, the triangle is the pivot. Drag the weights."));
        const A = arr.slice(), Lx = 40, R = 640, X = v => Lx + v / 1000 * (R - Lx), V = px => Math.round(Math.max(0, Math.min(1000, (px - Lx) / (R - Lx) * 1000))); let focus = -1;
        const layout = () => { const bins = {}; return A.map((v, i) => { const b = Math.round(X(v) / 16); bins[b] = (bins[b] || 0) + 1; return { i, x: X(v), y: 186 - (bins[b] - 1) * 15 }; }); };
        const draw = () => { const g = prep(x.el, 290), m = mean(A), lo = Math.min(...A), hi = Math.max(...A), mid = (lo + hi) / 2;
          g.strokeStyle = WHITE; g.lineWidth = 3; g.beginPath(); g.moveTo(Lx, 198); g.lineTo(R, 198); g.stroke();
          [0, 250, 500, 750, 1000].forEach(k => { g.strokeStyle = MUTED; g.lineWidth = 1; g.beginPath(); g.moveTo(X(k), 198); g.lineTo(X(k), 206); g.stroke(); txt(g, k, X(k), 280, { size: 18 }); });
          g.setLineDash([5, 6]); g.strokeStyle = focus === 0 ? AMBER : MUTED; g.lineWidth = focus === 0 ? 2.5 : 1.5; g.beginPath(); g.moveTo(X(mid), 30); g.lineTo(X(mid), 198); g.stroke(); g.setLineDash([]);
          txt(g, L("середина", "ортосу", "middle"), X(mid), 24, { size: 18, c: focus === 0 ? AMBER : MUTED });
          layout().forEach(d => dot(g, d.x, d.y, 6, focus === 1 && A[d.i] < mid ? AMBER : NEON, 8));
          glow(g, AMBER, 12); poly(g, [[X(m), 200], [X(m) - 16, 240], [X(m) + 16, 240]], AMBER, ambT(.3)); noGlow(g);
          txt(g, fmt(m, 0), X(m), 262, { size: 22, c: AMBER, w: 500 });
          x.cap.innerHTML = L(`Среднее <b>${fmt(m, 1)}</b> · середина крайних ${fmt(mid, 1)}`, `Орточо <b>${fmt(m, 1)}</b> · четтердин ортосу ${fmt(mid, 1)}`, `Average <b>${fmt(m, 1)}</b> · middle of extremes ${fmt(mid, 1)}`);
        };
        draggable(x.el, () => layout().map(d => ({ x: d.x, y: d.y, id: d.i })), (i, mx) => { A[i] = V(mx); draw(); });
        draw(); return { focus(i) { focus = i; draw(); } };
      } };
  }},
};

/* =========================================================
   Одноразовые задачи. 3D-тела можно вращать; каждый шаг решения меняет то, что показано.
   ========================================================= */
const s3 = Math.sqrt(3);
const regular = (n, r, rot, cx, cy) => Array.from({ length: n }, (_, i) => { const tt = rot + i * 2 * Math.PI / n; return [cx + r * Math.cos(tt), cy - r * Math.sin(tt)]; });
const circ = (g, cx, cy, r, c, f) => { g.beginPath(); g.arc(cx, cy, r, 0, 7); if (f) { g.fillStyle = f; g.fill(); } g.strokeStyle = c; g.lineWidth = 2; g.stroke(); };

// spec: outer(g,v,opts), inner(g,v,opts), measure(g,v) — что равно чему, cut(h) → {outer:[shape,r], inner:[shape,r]}, X0, stages:[mode] (mode: "measure" | "volumes" | "slice")
function solid3d(host, spec) {
  const x = explorerShell(host, L("Вращайте фигуру пальцем или мышью. Нажимайте на шаги решения — рисунок покажет каждый.", "Фигураны манжаңыз же чычкан менен айлантыңыз. Чыгарылыштын кадамдарын басыңыз — сүрөт ар бирин көрсөтөт.", "Rotate the solid with your finger or mouse. Tap the solution steps — the picture shows each one."));
  let mode = "volumes", h = 0.3;
  const H = 360;
  const v = View3D(x.el, H, (g, v) => {
    const sliceOn = mode === "slice";
    v.cx = sliceOn ? 235 : 340; v.scale = sliceOn ? 110 : 135;
    if (sliceOn) plane3(g, v, h, 1.35, AMBER);
    spec.outer(g, v, { fill: mode === "volumes" ? INK3 + ".05)" : null });
    spec.inner(g, v, { strong: mode !== "slice" });
    if (mode === "measure") spec.measure(g, v);
    if (sliceOn) {
      const c = spec.cut(h), sec = (k, r, color, fill) => { if (r <= 0) return; const pts = k === "circle" ? circle3(r, h) : [[-r, h, -r], [r, h, -r], [r, h, r], [-r, h, r]]; poly(g, pts.map(v.P), color, fill, 2.5); };
      sec(c.outer[0], c.outer[1], AMBER, null); sec(c.inner[0], c.inner[1], NEON, tint(.4));
      // сечение сверху, справа
      const ix = 560, iy = 165, S = 80, shape = (k, r, col, fill) => { if (r <= 0) return; if (k === "circle") circ(g, ix, iy, r * S, col, fill); else { g.fillStyle = fill || "transparent"; g.fillRect(ix - r * S, iy - r * S, 2 * r * S, 2 * r * S); g.strokeStyle = col; g.lineWidth = 2; g.strokeRect(ix - r * S, iy - r * S, 2 * r * S, 2 * r * S); } };
      shape(c.outer[0], c.outer[1], AMBER, ambT(.06)); shape(c.inner[0], c.inner[1], NEON, tint(.35));
      txt(g, L("сечение", "кесилиш", "section"), ix, iy + S + 40, { size: 20 });
      const ar = (k, r) => r <= 0 ? 0 : k === "circle" ? Math.PI * r * r : 4 * r * r, q = ar(...c.outer) ? ar(...c.inner) / ar(...c.outer) : 0;
      x.cap.innerHTML = L(`В этом слое голубое занимает <b>${fmt(q, 3)}</b>. Среднее по всем слоям = ответ <b>${fmt(spec.X0, 3)}</b>.`, `Бул катмарда көк <b>${fmt(q, 3)}</b> ээлейт. Бардык катмарлар боюнча орточо = жооп <b>${fmt(spec.X0, 3)}</b>.`, `In this layer the blue part takes <b>${fmt(q, 3)}</b>. The average over all layers is the answer <b>${fmt(spec.X0, 3)}</b>.`);
    } else if (mode === "measure") x.cap.innerHTML = spec.measureCap();
    else x.cap.innerHTML = spec.volCap();
  });
  const row = slider(x.sl, L("Высота среза", "Кесүү бийиктиги", "Slice height"), -1, 1, 0.01, h, val => fmt(val, 2), val => { h = val; if (mode !== "slice") { mode = "slice"; } v.stopSpin(); v.draw(); });
  const views = document.createElement("div"); views.className = "row views";
  [[L("Спереди", "Алдынан", "Front"), 0, 0], [L("Сверху", "Үстүнөн", "Top"), 0, 1.45], [L("Наискосок", "Кыйгач", "Angled"), -0.6, 0.38]].forEach(([lbl, yw, pt]) => { const b = document.createElement("button"); b.className = "btn sm plain"; b.textContent = lbl; b.onclick = () => v.setView(yw, pt); views.appendChild(b); });
  x.sl.appendChild(views);
  v.start();
  return { focus(i) { const st = spec.stages[Math.min(i, spec.stages.length - 1)]; mode = st[0]; if (st[1]) v.setView(st[1][0], st[1][1]); else v.draw(); } };
}
// подписи-размерные линии в 3D
function dimLine(g, v, a, b, label, color = AMBER) {
  line3(g, v, [a, b], color, { lw: 3, back: false, glowIt: true });
  [a, b].forEach(p => { const q = v.P(p); dot(g, q[0], q[1], 4, color, 6); });
  const m = v.P([a[0] + (b[0] - a[0]) * .75, a[1] + (b[1] - a[1]) * .75, a[2] + (b[2] - a[2]) * .75]); txt(g, label, m[0] + 14, m[1] + 8, { size: 24, c: color, w: 500, align: "left" });
}

function montecarlo(host, spec) {
  const x = explorerShell(host, L("Бросайте случайные точки в большую фигуру. Доля голубых приближается к ответу — так площади считают компьютеры.", "Чоң фигурага кокус чекиттерди ыргытыңыз. Көктөрдүн үлүшү жоопко жакындайт — компьютерлер аянтты ушинтип эсептейт.", "Throw random points into the big shape. The share of blue ones approaches the answer — that's how computers measure areas."));
  const cx = 200, cy = 180, R = 150, pts = [], hist = [], sh = spec(cx, cy, R); let anim = null, focus = -1;
  const draw = () => { const g = prep(x.el, 370);
    pts.forEach(p => { g.fillStyle = p[2] ? NEON : DIM; g.beginPath(); g.arc(p[0], p[1], 2.2, 0, 7); g.fill(); });
    sh.drawOuter(g); sh.drawInner(g); if (focus === 0 && sh.measure) sh.measure(g);
    const Lx = 400, Rr = 660, T = 40, B = 320, Y = val => B - val * (B - T);
    g.strokeStyle = MUTED; g.lineWidth = 1; g.beginPath(); g.moveTo(Lx, T); g.lineTo(Lx, B); g.lineTo(Rr, B); g.stroke();
    txt(g, "1", Lx - 8, T + 6, { size: 18, align: "right" }); txt(g, "0", Lx - 8, B + 6, { size: 18, align: "right" });
    g.setLineDash([6, 6]); g.strokeStyle = MINT; g.lineWidth = 1.5; g.beginPath(); g.moveTo(Lx, Y(sh.X0)); g.lineTo(Rr, Y(sh.X0)); g.stroke(); g.setLineDash([]);
    txt(g, fmt(sh.X0, 3), Rr, Y(sh.X0) - 10, { size: 20, c: MINT, align: "right" });
    if (hist.length > 1) { glow(g, NEON, 8); g.strokeStyle = NEON; g.lineWidth = 2; g.beginPath(); hist.forEach((val, i) => { const xx = Lx + i / (Math.max(hist.length, 60) - 1) * (Rr - Lx); i ? g.lineTo(xx, Y(val)) : g.moveTo(xx, Y(val)); }); g.stroke(); noGlow(g); }
    const k = pts.filter(p => p[2]).length;
    x.cap.innerHTML = pts.length ? L(`Внутри <b>${k}</b> из ${pts.length} → доля <b>${fmt(k / pts.length, 3)}</b> · точно ${fmt(sh.X0, 3)}`, `Ичинде <b>${k}</b> / ${pts.length} → үлүш <b>${fmt(k / pts.length, 3)}</b> · так ${fmt(sh.X0, 3)}`, `Inside <b>${k}</b> of ${pts.length} → share <b>${fmt(k / pts.length, 3)}</b> · exact ${fmt(sh.X0, 3)}`) : (sh.cap0 ? sh.cap0() : "");
  };
  const throwSome = n => { let c = 0, guard = 0; while (c < n && guard++ < 10000) { const p = [cx + (Math.random() * 2 - 1) * R * 1.05, cy + (Math.random() * 2 - 1) * R * 1.05]; if (!sh.inOuter(p[0], p[1])) continue; p.push(sh.inInner(p[0], p[1])); pts.push(p); c++; } hist.push(pts.filter(p => p[2]).length / pts.length); };
  const row = document.createElement("div"); row.className = "row";
  const b1 = document.createElement("button"); b1.className = "btn sm"; b1.textContent = L("Бросить 600 точек", "600 чекит ыргытуу", "Throw 600 points");
  const b2 = document.createElement("button"); b2.className = "btn sm plain"; b2.textContent = L("Сначала", "Башынан", "Reset");
  const run = () => { cancelAnimationFrame(anim); let left = 60; const step = () => { throwSome(10); draw(); if (--left > 0 && !reduced) anim = requestAnimationFrame(step); else { while (left-- > 0) throwSome(10); draw(); } }; step(); };
  b1.onclick = run; b2.onclick = () => { cancelAnimationFrame(anim); pts.length = 0; hist.length = 0; draw(); };
  row.append(b1, b2); x.sl.appendChild(row); draw();
  return { focus(i) { focus = i; if (i === 0) { pts.length = 0; hist.length = 0; } if (i >= 2 && !pts.length) run(); else draw(); } };
}
const sq2 = (g, cx, cy, R) => { g.strokeStyle = WHITE; g.lineWidth = 2; g.strokeRect(cx - R, cy - R, 2 * R, 2 * R); };
const ring2 = (cx, cy, R) => ({ inOuter: (x, y) => Math.hypot(x - cx, y - cy) <= R, drawOuter: g => { g.strokeStyle = WHITE; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke(); } });
const dim2 = (g, a, b, label) => { glow(g, AMBER, 8); g.strokeStyle = AMBER; g.lineWidth = 3; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); noGlow(g); dot(g, a[0], a[1], 4, AMBER); dot(g, b[0], b[1], 4, AMBER); txt(g, label, (a[0] + b[0]) / 2 + 12, (a[1] + b[1]) / 2 - 10, { size: 22, c: AMBER, w: 500, align: "left" }); };

const ONCE = [
  { q: () => L("Какую часть объёма куба занимает вписанный в него <b>шар</b>?", "Кубга сызылган <b>шар</b> кубдун көлөмүнүн канча бөлүгүн ээлейт?", "What fraction of a cube's volume does the inscribed <b>ball</b> occupy?"), X0: Math.PI / 6,
    term: () => L("отношение объёма шара к объёму куба", "шардын көлөмүнүн кубдун көлөмүнө катышын", "the ratio of the ball's volume to the cube's"),
    art: () => L("Пример 18 статьи. Автор пишет, что правильный «глазомерный» ответ ½ обычно дают инженеры и квалифицированные рабочие, а студенты отвечают от 2/3 до 9/10. Задача без вариантов, поэтому в статье она только для урока, не для теста.", "Макаланын 18-мисалы. Автор туура «көз өлчөм» жооп ½ди адатта инженерлер жана квалификациялуу жумушчулар берет, ал эми студенттер 2/3төн 9/10го чейин жооп берет деп жазат. Маселенин варианты жок, ошондуктан макалада ал тест үчүн эмес, сабак үчүн гана.", "Example 18 of the article. The author writes that the right “eye-measurer” answer ½ is usually given by engineers and skilled workers, while students answer between 2/3 and 9/10. The problem has no variants, so in the article it is for lessons only, not tests."),
    st: () => [[L("Шар касается всех шести граней куба. Поэтому его диаметр равен ребру.", "Шар кубдун бардык алты жагына тийет. Ошондуктан анын диаметри кырына барабар.", "The ball touches all six faces of the cube, so its diameter equals the edge."), "2r = a"],
      [L("Записываем объёмы через ребро a.", "Көлөмдөрдү a кыры аркылуу жазабыз.", "Write both volumes using the edge a."), L("V шара = (4/3)π(a/2)³ = πa³/6     V куба = a³", "V шар = (4/3)π(a/2)³ = πa³/6     V куб = a³", "V ball = (4/3)π(a/2)³ = πa³/6     V cube = a³")],
      [L("Делим. Ребро сокращается — ответ не зависит от размера куба.", "Бөлөбүз. Кыр кыскарат — жооп кубдун өлчөмүнө көз каранды эмес.", "Divide. The edge cancels — the answer doesn't depend on the cube's size."), "π/6 ≈ 0,524"],
      [L("Проверка срезами: в каждом слое круг занимает часть квадрата; среднее по слоям — тот же ответ.", "Кесиндилер менен текшерүү: ар бир катмарда тегерек квадраттын бир бөлүгүн ээлейт; катмарлар боюнча орточо — ошол эле жооп.", "Check with slices: in each layer the circle fills part of the square; the average over the layers is the same answer."), null]],
    x: h => solid3d(h, { X0: Math.PI / 6, stages: [["measure", [0, 0]], ["volumes", [-0.6, 0.38]], ["volumes"], ["slice", [-0.5, 0.5]]],
      outer: (g, v, o) => cube3(g, v, 1, WHITE, { fill: o.fill, lw: 1.6 }), inner: (g, v) => sphere3(g, v, 1, NEON),
      measure: (g, v) => { dimLine(g, v, [0, -1, 0], [0, 1, 0], "2r"); dimLine(g, v, [1, -1, 1], [1, 1, 1], "a", MINT); },
      measureCap: () => L("Спереди видно: круг вписан в квадрат — <b>2r = a</b>.", "Алдынан көрүнөт: тегерек квадратка сызылган — <b>2r = a</b>.", "From the front: the circle is inscribed in the square — <b>2r = a</b>."),
      volCap: () => L("Шар занимает чуть больше половины куба: <b>π/6 ≈ 0,524</b>.", "Шар кубдун жарымынан бир аз көбүн ээлейт: <b>π/6 ≈ 0,524</b>.", "The ball takes a bit more than half the cube: <b>π/6 ≈ 0.524</b>."),
      cut: hh => ({ outer: ["square", 1], inner: ["circle", Math.sqrt(Math.max(0, 1 - hh * hh))] }) }) },
  { q: () => L("Какую часть площади квадрата занимает вписанный в него <b>круг</b>?", "Квадратка сызылган <b>тегерек</b> квадраттын аянтынын канча бөлүгүн ээлейт?", "What fraction of a square's area does the inscribed <b>circle</b> occupy?"), X0: Math.PI / 4,
    st: () => [[L("Сторона квадрата равна диаметру круга.", "Квадраттын жагы тегеректин диаметрине барабар.", "The side of the square equals the circle's diameter."), "a = 2r"], [L("Площади.", "Аянттар.", "Areas."), L("круг πr²     квадрат (2r)² = 4r²", "тегерек πr²     квадрат (2r)² = 4r²", "circle πr²     square (2r)² = 4r²")], [L("Отношение.", "Катыш.", "Ratio."), "π/4 ≈ 0,785"]],
    x: h => montecarlo(h, (cx, cy, R) => ({ X0: Math.PI / 4, inOuter: (x, y) => Math.abs(x - cx) <= R && Math.abs(y - cy) <= R, inInner: (x, y) => Math.hypot(x - cx, y - cy) <= R,
      drawOuter: g => sq2(g, cx, cy, R), drawInner: g => { glow(g, NEON, 8); circ(g, cx, cy, R, NEON, tint(.08)); noGlow(g); }, measure: g => { dim2(g, [cx - R, cy], [cx + R, cy], "2r"); } })) },
  { q: () => L("Какую часть объёма цилиндра, <b>описанного вокруг шара</b>, занимает сам шар?", "<b>Шардын айланасына сызылган</b> цилиндрдин көлөмүнүн канча бөлүгүн шар ээлейт?", "What fraction of the volume of a <b>cylinder circumscribed about a ball</b> does the ball occupy?"), X0: 2 / 3,
    st: () => [[L("Шар касается обоих оснований и боковой поверхности: высота цилиндра — диаметр, радиусы равны.", "Шар эки негизге жана каптал бетине тийет: цилиндрдин бийиктиги — диаметр, радиустар барабар.", "The ball touches both bases and the side: the height is the diameter, the radii are equal."), "h = 2r"],
      [L("Объёмы.", "Көлөмдөр.", "Volumes."), L("V шара = (4/3)πr³     V цилиндра = πr²·2r = 2πr³", "V шар = (4/3)πr³     V цилиндр = πr²·2r = 2πr³", "V ball = (4/3)πr³     V cylinder = πr²·2r = 2πr³")],
      [L("Отношение.", "Катыш.", "Ratio."), "(4/3) ÷ 2 = 2/3 ≈ 0,667"],
      [L("Архимед так гордился этим открытием, что попросил выбить шар в цилиндре на своей могиле.", "Архимед бул ачылышы менен ушунчалык сыймыктанган, мүрзөсүнө цилиндрдеги шарды чегип коюуну суранган.", "Archimedes was so proud of this that he asked for a ball in a cylinder to be carved on his tomb."), null]],
    x: h => solid3d(h, { X0: 2 / 3, stages: [["measure", [0, 0]], ["volumes", [-0.6, 0.38]], ["slice", [-0.5, 0.5]], ["slice"]],
      outer: (g, v, o) => cylinder3(g, v, 1, 1, WHITE, o.fill), inner: (g, v) => sphere3(g, v, 1, NEON),
      measure: (g, v) => { dimLine(g, v, [0, -1, 0], [0, 1, 0], "h = 2r"); dimLine(g, v, [0, 1, 0], [1, 1, 0], "r", MINT); },
      measureCap: () => L("Высота цилиндра равна диаметру шара: <b>h = 2r</b>.", "Цилиндрдин бийиктиги шардын диаметрине барабар: <b>h = 2r</b>.", "The cylinder's height equals the ball's diameter: <b>h = 2r</b>."),
      volCap: () => L("Шар занимает ровно <b>2/3</b> цилиндра.", "Шар цилиндрдин так <b>2/3</b> бөлүгүн ээлейт.", "The ball takes exactly <b>2/3</b> of the cylinder."),
      cut: hh => ({ outer: ["circle", 1], inner: ["circle", Math.sqrt(Math.max(0, 1 - hh * hh))] }) }) },
  { q: () => L("Какую часть объёма цилиндра занимает <b>конус</b> с тем же основанием и высотой?", "Ошол эле негизи жана бийиктиги бар <b>конус</b> цилиндрдин көлөмүнүн канча бөлүгүн ээлейт?", "What fraction of a cylinder's volume does a <b>cone</b> with the same base and height occupy?"), X0: 1 / 3,
    st: () => [[L("У конуса и цилиндра одинаковые основание S и высота h.", "Конус менен цилиндрдин негизи S жана бийиктиги h бирдей.", "The cone and the cylinder share the base S and the height h."), null],
      [L("Объёмы.", "Көлөмдөр.", "Volumes."), L("V конуса = ⅓·S·h     V цилиндра = S·h", "V конус = ⅓·S·h     V цилиндр = S·h", "V cone = ⅓·S·h     V cylinder = S·h")],
      [L("Срезы: радиус сечения конуса уменьшается линейно до нуля — поэтому площадь слоя падает как квадрат, и в среднем получается ⅓.", "Кесилиштер: конустун кесилишинин радиусу нөлгө чейин сызыктуу кичирейет — ошондуктан катмардын аянты квадрат сыяктуу азаят, орточосу ⅓.", "Slices: the cone's section radius shrinks linearly to zero, so the layer area falls like a square, averaging ⅓."), "1/3 ≈ 0,333"]],
    x: h => solid3d(h, { X0: 1 / 3, stages: [["measure", [0, 0.1]], ["volumes", [-0.6, 0.38]], ["slice", [-0.5, 0.5]]],
      outer: (g, v, o) => cylinder3(g, v, 1, 1, WHITE, o.fill), inner: (g, v) => cone3(g, v, 1, 1, NEON, tint(.15)),
      measure: (g, v) => { dimLine(g, v, [1.15, -1, 0], [1.15, 1, 0], "h"); dimLine(g, v, [0, -1, 0], [1, -1, 0], "r", MINT); },
      measureCap: () => L("Одинаковые <b>основание</b> и <b>высота</b>.", "Бирдей <b>негиз</b> жана <b>бийиктик</b>.", "The same <b>base</b> and <b>height</b>."),
      volCap: () => L("Конус — ровно <b>⅓</b> цилиндра.", "Конус — цилиндрдин так <b>⅓</b> бөлүгү.", "The cone is exactly <b>⅓</b> of the cylinder."),
      cut: hh => ({ outer: ["circle", 1], inner: ["circle", (1 - hh) / 2] }) }) },
  { q: () => L("Какую часть площади круга занимает вписанный в него <b>квадрат</b>?", "Тегерекке сызылган <b>квадрат</b> тегеректин аянтынын канча бөлүгүн ээлейт?", "What fraction of a circle's area does the inscribed <b>square</b> occupy?"), X0: 2 / Math.PI,
    st: () => [[L("Диагональ квадрата равна диаметру круга.", "Квадраттын диагоналы тегеректин диаметрине барабар.", "The square's diagonal equals the circle's diameter."), "d = 2r"], [L("Площадь квадрата через диагональ.", "Квадраттын аянты диагонал аркылуу.", "The square's area via its diagonal."), "S = d²/2 = 2r²"], [L("Отношение.", "Катыш.", "Ratio."), "2r² / πr² = 2/π ≈ 0,637"]],
    x: h => montecarlo(h, (cx, cy, R) => { const P = regular(4, R, Math.PI / 4, cx, cy); return { X0: 2 / Math.PI, ...ring2(cx, cy, R), inInner: (x, y) => inPoly(x, y, P), drawInner: g => { glow(g, NEON, 8); poly(g, P, NEON, tint(.08)); noGlow(g); }, measure: g => dim2(g, P[1], P[3], "d = 2r") }; }) },
  { q: () => L("Какую часть объёма шара занимает вписанный в него <b>куб</b>?", "Шарга сызылган <b>куб</b> шардын көлөмүнүн канча бөлүгүн ээлейт?", "What fraction of a ball's volume does the inscribed <b>cube</b> occupy?"), X0: 2 / (Math.PI * s3),
    st: () => [[L("Все 8 вершин куба лежат на шаре, поэтому диагональ куба (через центр) равна диаметру.", "Кубдун 8 чокусу тең шарда жатат, ошондуктан кубдун диагоналы (борбор аркылуу) диаметрге барабар.", "All 8 vertices lie on the ball, so the cube's space diagonal equals the diameter."), "a√3 = 2r   →   a = 2r/√3"],
      [L("Объёмы.", "Көлөмдөр.", "Volumes."), L("V куба = a³ = 8r³/(3√3)     V шара = (4/3)πr³", "V куб = a³ = 8r³/(3√3)     V шар = (4/3)πr³", "V cube = a³ = 8r³/(3√3)     V ball = (4/3)πr³")],
      [L("Отношение.", "Катыш.", "Ratio."), "2/(π√3) ≈ 0,368"]],
    x: h => solid3d(h, { X0: 2 / (Math.PI * s3), stages: [["measure", [-0.75, 0.6]], ["volumes", [-0.6, 0.38]], ["slice", [-0.5, 0.5]]],
      outer: (g, v) => sphere3(g, v, 1, WHITE, .06), inner: (g, v) => cube3(g, v, 1 / s3, NEON, { fill: tint(.08), lw: 2.2, glowIt: true }),
      measure: (g, v) => { const a = 1 / s3; dimLine(g, v, [-a, -a, -a], [a, a, a], "a√3 = 2r"); },
      measureCap: () => L("Диагональ куба проходит через центр шара: <b>a√3 = 2r</b>.", "Кубдун диагоналы шардын борбору аркылуу өтөт: <b>a√3 = 2r</b>.", "The cube's diagonal passes through the ball's centre: <b>a√3 = 2r</b>."),
      volCap: () => L("Куб занимает лишь около <b>37%</b> шара.", "Куб шардын болгону <b>37%</b>тайын ээлейт.", "The cube takes only about <b>37%</b> of the ball."),
      cut: hh => ({ outer: ["circle", Math.sqrt(Math.max(0, 1 - hh * hh))], inner: ["square", Math.abs(hh) <= 1 / s3 ? 1 / s3 : 0] }) }) },
  { q: () => L("Какую часть площади круга занимает вписанный правильный <b>шестиугольник</b>?", "Тегерекке сызылган туура <b>алты бурчтук</b> анын аянтынын канча бөлүгүн ээлейт?", "What fraction of a circle's area does the inscribed regular <b>hexagon</b> occupy?"), X0: 3 * s3 / (2 * Math.PI),
    st: () => [[L("Шестиугольник складывается из 6 равносторонних треугольников со стороной r.", "Алты бурчтук жагы r болгон 6 тең жактуу үч бурчтуктан турат.", "The hexagon is made of 6 equilateral triangles with side r."), "S = 6·(√3/4)r² = (3√3/2)r²"], [L("Отношение.", "Катыш.", "Ratio."), "(3√3/2) ÷ π ≈ 0,827"]],
    x: h => montecarlo(h, (cx, cy, R) => { const P = regular(6, R, 0, cx, cy); return { X0: 3 * s3 / (2 * Math.PI), ...ring2(cx, cy, R), inInner: (x, y) => inPoly(x, y, P), drawInner: g => { glow(g, NEON, 8); poly(g, P, NEON, tint(.08)); noGlow(g); }, measure: g => { P.forEach(p => { g.strokeStyle = AMBER; g.lineWidth = 1.5; g.beginPath(); g.moveTo(cx, cy); g.lineTo(...p); g.stroke(); }); dim2(g, [cx, cy], P[0], "r"); } }; }) },
  { q: () => L("Какую часть площади круга занимает вписанный правильный <b>треугольник</b>?", "Тегерекке сызылган туура <b>үч бурчтук</b> анын аянтынын канча бөлүгүн ээлейт?", "What fraction of a circle's area does the inscribed equilateral <b>triangle</b> occupy?"), X0: 3 * s3 / (4 * Math.PI),
    st: () => [[L("Сторона вписанного треугольника.", "Сызылган үч бурчтуктун жагы.", "The side of the inscribed triangle."), "a = r√3"], [L("Его площадь.", "Анын аянты.", "Its area."), "S = (√3/4)a² = (3√3/4)r²"], [L("Отношение.", "Катыш.", "Ratio."), "(3√3/4) ÷ π ≈ 0,413"]],
    x: h => montecarlo(h, (cx, cy, R) => { const P = regular(3, R, Math.PI / 2, cx, cy); return { X0: 3 * s3 / (4 * Math.PI), ...ring2(cx, cy, R), inInner: (x, y) => inPoly(x, y, P), drawInner: g => { glow(g, NEON, 8); poly(g, P, NEON, tint(.08)); noGlow(g); }, measure: g => dim2(g, P[1], P[2], "a = r√3") }; }) },
  { q: () => L("Какую часть площади правильного треугольника занимает вписанный в него <b>круг</b>?", "Туура үч бурчтукка сызылган <b>тегерек</b> анын аянтынын канча бөлүгүн ээлейт?", "What fraction of an equilateral triangle's area does the inscribed <b>circle</b> occupy?"), X0: Math.PI / (3 * s3),
    st: () => [[L("Радиус вписанного круга.", "Сызылган тегеректин радиусу.", "The inscribed circle's radius."), "r = a / (2√3)"], [L("Площади.", "Аянттар.", "Areas."), L("круг πa²/12     треугольник (√3/4)a²", "тегерек πa²/12     үч бурчтук (√3/4)a²", "circle πa²/12     triangle (√3/4)a²")], [L("Отношение.", "Катыш.", "Ratio."), "π/(3√3) ≈ 0,605"]],
    x: h => montecarlo(h, (cx, cy, R) => { const oy = cy + R * 0.15, P = regular(3, R, Math.PI / 2, cx, oy), r = R / 2; return { X0: Math.PI / (3 * s3), inOuter: (x, y) => inPoly(x, y, P), inInner: (x, y) => Math.hypot(x - cx, y - oy) <= r,
      drawOuter: g => poly(g, P, WHITE, null, 2), drawInner: g => { glow(g, NEON, 8); circ(g, cx, oy, r, NEON, tint(.08)); noGlow(g); }, measure: g => dim2(g, [cx, oy], [cx, oy + r], "r") }; }) },
];
const ONCE_TASKS = ONCE.map((tk, idx) => ({ topic: "once", key: "once" + idx, name: () => L("Одноразовая задача", "Бир жолку маселе", "One-time problem"),
  gen: () => ({ text: tk.q() + " " + L("Ответ — число от 0 до 1.", "Жооп — 0 менен 1дин ортосундагы сан.", "The answer is a number between 0 and 1."), unit: "", X0: tk.X0, impossible: x => x <= 0 || x >= 1, steps: tk.st(), explore: tk.x,
    term: tk.term ? tk.term() : L("отношение", "катышты", "the ratio"),
    art: tk.art ? tk.art() : L("Этой задачи нет в статье: она придумана по образцу примера 18 (шар в кубе) — красивое отношение с одним ответом. Поэтому, как и пример 18, она только для обучения.", "Бул маселе макалада жок: ал 18-мисалдын (куб ичиндеги шар) үлгүсү боюнча ойлонуп табылган — бир гана жообу бар кооз катыш. Ошондуктан 18-мисал сыяктуу ал үйрөнүү үчүн гана.", "This problem is not in the article: it was made up following Example 18 (ball in a cube) — a beautiful ratio with a single answer. So, like Example 18, it is for learning only.") }) }));

const TERM = () => ({ segment: L("положение точки на отрезке", "кесиндидеги чекиттин ордун", "the position of the point"), angle: L("величину угла в градусах", "бурчтун градустагы чоңдугун", "the angle in degrees"), area: L("площадь фигуры", "фигуранын аянтын", "the area of the shape"), mass: L("центр масс", "масса борборун", "the centre of mass"), triangle: L("третью сторону по теореме косинусов", "косинустар теоремасы боюнча үчүнчү жакты", "the third side by the law of cosines"), cubic: L("корень уравнения", "теңдеменин тамырын", "the root of the equation"), average: L("среднее арифметическое", "орточо арифметикалыкты", "the arithmetic mean") });
const ART = () => ({
  segment: L("Пример 6 — задача «Стрелки». Автор пишет, что это единственная задача такого типа, которую он нашёл в литературе: на отрезке [0, 1] стоит кружок, нужно назвать дробь, где он находится.", "6-мисал — «Жебелер» маселеси. Автор адабияттан тапкан мындай типтеги жалгыз маселе ушул деп жазат: [0, 1] кесиндисинде тегерекче турат, анын ордун бөлчөк менен айтуу керек.", "Example 6 — the “Arrows” problem. The author writes it was the only problem of this type he found in the literature: a small circle sits on [0, 1], and you name the fraction where it is."),
  angle: L("Пример 8 — гониометрия, измерение углов на глаз. В статье ученику сначала показывают образцы: угол 10° и угол 90°.", "8-мисал — гониометрия, бурчтарды көз менен өлчөө. Макалада окуучуга адегенде үлгүлөр көрсөтүлөт: 10° жана 90° бурч.", "Example 8 — goniometry, measuring angles by eye. In the article the student is first shown samples: a 10° angle and a 90° angle."),
  area: L("Пример 13 — площадь сложной фигуры через сравнение с маленьким квадратом. Мы сравниваем с прямоугольником, потому что автор предупреждает: на разных экранах фигуры разного размера, а отношение площадей от экрана не зависит.", "13-мисал — татаал фигуранын аянтын кичине квадрат менен салыштыруу аркылуу табуу. Биз тик бурчтук менен салыштырабыз, анткени автор эскертет: ар кандай экрандарда фигуралардын өлчөмү ар башка, ал эми аянттардын катышы экранга көз каранды эмес.", "Example 13 — the area of a complex shape by comparing it with a small square. We compare with a rectangle because the author warns that shapes look different sizes on different screens, while the ratio of areas does not."),
  mass: L("Пример 25 (раздел «Физика») — центр масс 3–10 случайных точек. Ответ — точка на рисунке, поэтому оценка зависит от расстояния до правильной точки.", "25-мисал («Физика» бөлүмү) — 3–10 кокус чекиттин масса борбору. Жооп — сүрөттөгү чекит, ошондуктан баа туура чекитке чейинки аралыкка жараша.", "Example 25 (Physics) — the centre of mass of 3–10 random points. The answer is a point in the picture, so the mark depends on the distance to the right point."),
  triangle: L("Пример 17 — теорема косинусов. На уроке автор предлагает: «Представьте треугольник со сторонами 10 и 20 и углом 120° между ними». Любой ответ от 21 до 29 показывает, что ученик готов учить саму теорему.", "17-мисал — косинустар теоремасы. Сабакта автор сунуштайт: «Жактары 10 жана 20, ортосундагы бурчу 120° болгон үч бурчтукту элестетиңиз». 21ден 29га чейинки ар кандай жооп окуучу теореманын өзүн үйрөнүүгө даяр экенин көрсөтөт.", "Example 17 — the law of cosines. For a lesson the author suggests: “Imagine a triangle with sides 10 and 20 and a 120° angle between them.” Any answer from 21 to 29 shows the student is ready to learn the law itself."),
  cubic: L("Пример 16 — «послеформульное» решение уравнений: x³ + x = 20, ответ около 2,6. Автор замечает, что «отличники» пытаются свести его к квадратному уравнению — напрасно.", "16-мисал — теңдемелерди «формуладан кийинки» чыгаруу: x³ + x = 20, жообу болжол менен 2,6. Автор «отличниктер» аны квадрат теңдемеге келтирүүгө аракет кылышат — бекер деп белгилейт.", "Example 16 — “post-formula” solving of equations: x³ + x = 20, answer about 2.6. The author notes that “top” students try to reduce it to a quadratic — in vain."),
  average: L("Пример 23 (раздел «Статистика»). Числа подобраны так, чтобы среднее было далеко от середины между наименьшим и наибольшим. Ответ меньше наименьшего или больше наибольшего — «невозможный», оценка «плохо».", "23-мисал («Статистика» бөлүмү). Сандар орточо эң кичине менен эң чоңдун ортосунан алыс болгудай тандалган. Эң кичинеден аз же эң чоңдон көп жооп — «мүмкүн эмес», баа «начар».", "Example 23 (Statistics). The numbers are chosen so the average is far from the middle between the smallest and largest. An answer below the smallest or above the largest is “impossible” and marked “poor”."),
});

/* =========================================================
   v6: новые задачи из статьи — пример 9 (ломаная), 19 (парабола), 24 (стандартное отклонение), 27 (камень)
   ========================================================= */
RANDOM_TASKS.broken = { topic: "phys", name: () => L("Длина ломаной", "Сынык сызыктын узундугу", "Length of a broken line"), gen(lv = 2) {
  const n = lv + 1, unit = rint(50, 80), pts = [[rnd(70, 140), rnd(60, 260)]];
  for (let i = 0; i < n; i++) { let p, tries = 0; do { const a = rnd(0, 2 * Math.PI), l = rnd(70, 190); p = [pts[i][0] + l * Math.cos(a), pts[i][1] + l * Math.sin(a)]; } while ((p[0] < 40 || p[0] > 640 || p[1] < 70 || p[1] > 300) && ++tries < 60); pts.push(p); }
  const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), total = segs.reduce((s, v) => s + v, 0), X0 = total / unit;
  const base = g => { g.strokeStyle = WHITE; g.lineWidth = 3; g.beginPath(); g.moveTo(30, 34); g.lineTo(30 + unit, 34); g.stroke(); [30, 30 + unit].forEach(x => { g.beginPath(); g.moveTo(x, 26); g.lineTo(x, 42); g.stroke(); }); txt(g, "= 1", 42 + unit, 42, { size: 24, c: WHITE, align: "left" });
    glow(g, NEON, 10); g.strokeStyle = NEON; g.lineWidth = 3; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); noGlow(g); pts.forEach(p => dot(g, p[0], p[1], 4, NEON, 6)); };
  return { text: L(`Во сколько раз ломаная из ${n} звеньев длиннее отрезка-единицы?`, `${n} звенолуу сынык сызык бирдик кесиндиден канча эсе узун?`, `How many times longer than the unit segment is this ${n}-segment broken line?`), unit: UNIT_TIMES(), h: 320,
    draw: g => base(g), X0, impossible: x => x <= 0, term: L("длину ломаной", "сынык сызыктын узундугун", "the length of the broken line"),
    art: L("Пример 9 статьи — длина ломаной из 2–4 звеньев. В статье это один из шагов от обычного глазомера (длина отрезка, пример 7) к интеллектуальному.", "Макаланын 9-мисалы — 2–4 звенолуу сынык сызыктын узундугу. Макалада бул кадимки көз өлчөмдөн (кесиндинин узундугу, 7-мисал) интеллектуалдыкка карай кадамдардын бири.", "Example 9 of the article — the length of a broken line of 2–4 segments, one of the steps from the ordinary eye measurer (segment length, Example 7) to the intellectual one."),
    steps: [[L("Длина ломаной — сумма длин её звеньев.", "Сынык сызыктын узундугу — звенолорунун узундуктарынын суммасы.", "A broken line's length is the sum of its segments."), segs.map(s => fmt(s / unit, 2)).join(" + ") + " = " + fmt(X0, 2)],
      [L("Приём: мысленно «распрямите» ломаную и приложите единицу несколько раз.", "Ыкма: сынык сызыкты ойдо «түздөп», бирдикти бир нече жолу коюп көрүңүз.", "Trick: mentally “straighten” the line and lay the unit along it several times."), null]],
    explore(host) {
      const x = explorerShell(host, L("Двигайте ползунок — ломаная распрямляется в отрезок, а снизу появляется линейка из единиц.", "Сыдырманы жылдырыңыз — сынык сызык түз кесиндиге айланат, төмөндө бирдиктерден турган сызгыч пайда болот.", "Move the slider — the broken line straightens out, and a ruler of units appears below."));
      let k = 0, sl; const sc = Math.min(1, 600 / total);
      const draw = () => { const g = prep(x.el, 340); const y0 = 300, sx = 30;
        // распрямление: каждое звено поворачивается к горизонтали и встаёт в ряд
        let cur = [pts[0][0] * (1 - k) + sx * k, pts[0][1] * (1 - k) + y0 * k], P = [cur.slice()];
        segs.forEach((l, i) => { const a0 = Math.atan2(pts[i + 1][1] - pts[i][1], pts[i + 1][0] - pts[i][0]), a = a0 * (1 - k), s = l * (1 - k + k * sc); cur = [cur[0] + s * Math.cos(a), cur[1] + s * Math.sin(a)]; P.push(cur.slice()); });
        g.strokeStyle = WHITE; g.lineWidth = 3; g.beginPath(); g.moveTo(30, 34); g.lineTo(30 + unit, 34); g.stroke(); txt(g, "= 1", 42 + unit, 42, { size: 24, c: WHITE, align: "left" });
        P.forEach((p, i) => { if (!i) return; g.strokeStyle = i % 2 ? NEON : MINT; g.lineWidth = 4; g.beginPath(); g.moveTo(...P[i - 1]); g.lineTo(...p); g.stroke(); });
        if (k > .95) { for (let i = 0; i * unit <= total + 1; i++) { const xx = sx + i * unit * sc; g.strokeStyle = AMBER; g.lineWidth = 2; g.beginPath(); g.moveTo(xx, y0 + 8); g.lineTo(xx, y0 + 22); g.stroke(); txt(g, i, xx, y0 + 40, { size: 18, c: AMBER }); } }
        x.cap.innerHTML = k > .95 ? L(`Длина = <b>${fmt(X0, 2)}</b> единицы.`, `Узундугу = <b>${fmt(X0, 2)}</b> бирдик.`, `Length = <b>${fmt(X0, 2)}</b> units.`) : L("Сдвиньте ползунок вправо.", "Сыдырманы оңго жылдырыңыз.", "Move the slider to the right.");
      };
      sl = slider(x.sl, L("Распрямить", "Түздөө", "Straighten"), 0, 1, 0.01, 0, v => Math.round(v * 100) + "%", v => { k = v; draw(); });
      draw(); return { focus(i) { k = i === 0 ? 1 : .5; sl.value = k; sl.dispatchEvent(new Event("input")); } };
    } };
}};

RANDOM_TASKS.stdev = { topic: "phys", name: () => L("Стандартное отклонение", "Стандарттык четтөө", "Standard deviation"), extraTime: 10, gen(lv = 2) {
  const cnt = lv === 1 ? 6 : lv === 2 ? 10 : 12, m0 = rint(30, 70), s0 = rnd(4, 18), arr = Array.from({ length: cnt }, () => Math.max(1, Math.round(m0 + s0 * (rand() + rand() + rand() - 1.5) * 1.4)));
  const mean = arr.reduce((s, v) => s + v, 0) / arr.length, X0 = Math.sqrt(arr.reduce((s, v) => s + (v - mean) ** 2, 0) / arr.length);
  return { text: L(`Каково стандартное отклонение этих ${cnt} чисел от их среднего?`, `Бул ${cnt} сандын орточосунан стандарттык четтөөсү канча?`, `What is the standard deviation of these ${cnt} numbers from their mean?`), numbers: arr.join(" "), unit: "",
    X0, impossible: x => x <= 0 || x > (Math.max(...arr) - Math.min(...arr)), th: [0.2, 0.35, 0.5], term: L("стандартное отклонение", "стандарттык четтөөнү", "the standard deviation"),
    art: L("Пример 24 статьи. Автор пишет, что для глазомера эта задача трудная, поэтому граница «отлично» может быть 20% — здесь так и сделано.", "Макаланын 24-мисалы. Автор бул маселе көз өлчөм үчүн оор экенин, ошондуктан «эң жакшы» чеги 20% болушу мүмкүн экенин жазат — бул жерде ушундай жасалган.", "Example 24 of the article. The author says this is hard for the eye measurer, so the “excellent” boundary may be 20% — as done here."),
    steps: [[L("Сначала среднее.", "Адегенде орточо.", "First, the mean."), `x̄ = ${fmt(mean, 1)}`],
      [L("Стандартное отклонение — «типичное» расстояние чисел от среднего. Примерно две трети чисел лежат в полосе x̄ ± σ.", "Стандарттык четтөө — сандардын орточодон «адаттагы» аралыгы. Сандардын болжол менен үчтөн экиси x̄ ± σ тилкесинде жатат.", "The standard deviation is the “typical” distance of numbers from the mean. About two thirds of them lie within x̄ ± σ."), "σ = √( Σ(xᵢ − x̄)² ÷ n )"],
      [L("Считаем точно.", "Так эсептейбиз.", "Compute exactly."), `σ ≈ ${fmt(X0, 2)}`]],
    explore(host) {
      const x = explorerShell(host, L("Перетаскивайте числа. Голубая полоса — среднее ± σ: чем сильнее разброс, тем она шире.", "Сандарды сүйрөңүз. Көк тилке — орточо ± σ: чачырандылык канча чоң болсо, ал ошончо кеңири.", "Drag the numbers. The blue band is mean ± σ: the bigger the spread, the wider it gets."));
      const A = arr.slice(), lo = Math.max(0, Math.min(...arr) - 20), hi = Math.max(...arr) + 20, Lx = 40, R = 640, X = v => Lx + (v - lo) / (hi - lo) * (R - Lx), V = px => Math.round(lo + (px - Lx) / (R - Lx) * (hi - lo));
      const layout = () => { const bins = {}; return A.map((v, i) => { const b = Math.round(X(v) / 16); bins[b] = (bins[b] || 0) + 1; return { i, x: X(v), y: 180 - (bins[b] - 1) * 16 }; }); };
      const draw = () => { const g = prep(x.el, 270), m = A.reduce((s, v) => s + v, 0) / A.length, sd = Math.sqrt(A.reduce((s, v) => s + (v - m) ** 2, 0) / A.length);
        g.fillStyle = tint(.14); g.fillRect(X(m - sd), 40, X(m + sd) - X(m - sd), 160); g.strokeStyle = NEON; g.lineWidth = 1; g.strokeRect(X(m - sd), 40, X(m + sd) - X(m - sd), 160);
        g.strokeStyle = WHITE; g.lineWidth = 2; g.beginPath(); g.moveTo(Lx, 196); g.lineTo(R, 196); g.stroke();
        g.strokeStyle = AMBER; g.lineWidth = 2.5; g.beginPath(); g.moveTo(X(m), 30); g.lineTo(X(m), 200); g.stroke(); txt(g, "x̄", X(m), 24, { c: AMBER, size: 22 });
        txt(g, "σ", (X(m) + X(m + sd)) / 2, 230, { c: NEON, size: 22 }); txt(g, "σ", (X(m) + X(m - sd)) / 2, 230, { c: NEON, size: 22 });
        layout().forEach(d => dot(g, d.x, d.y, 6, WHITE, 6));
        x.cap.innerHTML = `x̄ = <b>${fmt(m, 1)}</b> · σ = <b>${fmt(sd, 2)}</b>`;
      };
      draggable(x.el, () => layout().map(d => ({ x: d.x, y: d.y, id: d.i })), (i, mx) => { A[i] = V(mx); draw(); });
      draw(); return { focus() { draw(); } };
    } };
}};

RANDOM_TASKS.stone = { topic: "phys", name: () => L("Камень вверх", "Жогору ыргытылган таш", "Stone thrown up"), gen(lv = 2) {
  const v = lv === 1 ? pick([10, 20, 30]) : rint(5, 30), g0 = 9.8, X0 = v * v / (2 * g0);
  return { text: L(`Камень бросили вертикально вверх со скоростью <b>${v} м/с</b>. На какую высоту он поднимется? (Сопротивлением воздуха пренебречь.)`, `Ташты <b>${v} м/с</b> ылдамдык менен тик жогору ыргытышты. Ал кандай бийиктикке көтөрүлөт? (Абанын каршылыгын эске албайбыз.)`, `A stone is thrown straight up at <b>${v} m/s</b>. How high will it rise? (Ignore air resistance.)`), unit: L("м", "м", "m"),
    X0, impossible: x => x <= 0, term: L("высоту подъёма", "көтөрүлүү бийиктигин", "the height reached"),
    art: L("Пример 27 статьи (раздел «Физика») — правила равноускоренного движения: «Камень бросили вверх со скоростью 10 м/с. На какую высоту он поднимется?»", "Макаланын 27-мисалы («Физика» бөлүмү) — бирдей ылдамдануучу кыймылдын эрежелери: «Ташты 10 м/с ылдамдык менен жогору ыргытышты. Ал кандай бийиктикке көтөрүлөт?»", "Example 27 of the article (Physics) — rules of accelerated motion: “A stone is thrown upward at 10 m/s. What height will it reach?”"),
    steps: [[L("Каждую секунду скорость падает примерно на 10 м/с (g ≈ 9,8).", "Ар бир секундада ылдамдык болжол менен 10 м/с азаят (g ≈ 9,8).", "Every second the speed drops by about 10 m/s (g ≈ 9.8)."), `t = v / g = ${v} / 9,8 ≈ ${fmt(v / g0, 2)} ${L("с", "с", "s")}`],
      [L("Средняя скорость на подъёме — половина начальной.", "Көтөрүлүүдөгү орточо ылдамдык — баштапкынын жарымы.", "The average speed on the way up is half the initial speed."), `h = (v/2) · t = v² / (2g)`],
      [L("Подставляем.", "Ордуна коебуз.", "Substitute."), `h = ${v}² / 19,6 ≈ ${fmt(X0, 1)} ${L("м", "м", "m")}`],
      [L("Заметьте: вдвое быстрее — в четыре раза выше.", "Байкаңыз: эки эсе тез — төрт эсе бийик.", "Note: twice as fast — four times as high."), null]],
    explore(host) {
      const x = explorerShell(host, L("Меняйте начальную скорость и смотрите, как растёт высота — пропорционально квадрату скорости.", "Баштапкы ылдамдыкты өзгөртүп, бийиктик кантип өсөрүн көрүңүз — ылдамдыктын квадратына пропорционалдуу.", "Change the initial speed and watch the height grow — in proportion to the speed squared."));
      let vv = v, tt = 1, anim = 0;
      const draw = () => { const g = prep(x.el, 320), B = 290, top = 30, Hm = 50, Y = h => B - h / Hm * (B - top), hmax = vv * vv / 19.6;
        for (let h = 0; h <= Hm; h += 10) { g.strokeStyle = tint(.1); g.lineWidth = 1; g.beginPath(); g.moveTo(60, Y(h)); g.lineTo(640, Y(h)); g.stroke(); txt(g, h + L(" м", " м", " m"), 54, Y(h) + 6, { size: 16, align: "right" }); }
        // траектория (смещаем по x для наглядности)
        g.setLineDash([4, 6]); g.strokeStyle = tint(.5); g.lineWidth = 1.5; g.beginPath(); for (let s = 0; s <= 1; s += .02) { const T = 2 * vv / 9.8 * s, h = vv * T - 4.9 * T * T; s ? g.lineTo(120 + s * 480, Y(Math.min(Hm, h))) : g.moveTo(120, Y(0)); } g.stroke(); g.setLineDash([]);
        const T = 2 * vv / 9.8 * tt / 2, h = vv * T - 4.9 * T * T; dot(g, 120 + tt / 2 * 480, Y(Math.min(Hm, h)), 10, WHITE, 16);
        g.strokeStyle = AMBER; g.lineWidth = 2; g.beginPath(); g.moveTo(60, Y(Math.min(Hm, hmax))); g.lineTo(640, Y(Math.min(Hm, hmax))); g.stroke();
        txt(g, `h = ${fmt(hmax, 1)}${L(" м", " м", " m")}`, 636, Y(Math.min(Hm, hmax)) - 8, { size: 22, c: AMBER, align: "right", w: 500 });
        x.cap.innerHTML = `v = ${vv} ${L("м/с", "м/с", "m/s")} → h = v²/2g = <b>${fmt(hmax, 1)}</b>`;
      };
      const play = () => { cancelAnimationFrame(anim); const t0 = performance.now(); const step = now => { tt = Math.min(1, (now - t0) / 1400); draw(); if (tt < 1 && !reduced && x.el.isConnected) anim = requestAnimationFrame(step); }; if (reduced) { tt = 1; draw(); } else anim = requestAnimationFrame(step); };
      slider(x.sl, L("Скорость", "Ылдамдык", "Speed"), 2, 31, 1, vv, val => val + L(" м/с", " м/с", " m/s"), val => { vv = val; tt = 1; draw(); });
      const b = document.createElement("button"); b.className = "btn sm"; b.textContent = L("Бросить", "Ыргытуу", "Throw"); b.onclick = play; x.sl.appendChild(b);
      draw(); return { focus(i) { if (i === 0) play(); else { tt = 1; draw(); } } };
    } };
}};

RANDOM_TASKS.parabola = { topic: "phys", type: "point", name: () => L("Вершина параболы", "Параболанын чокусу", "Vertex of a parabola"), gen(lv = 2) {
  const H = 340, hx = rnd(180, 500), up = rand() < .5, ky = up ? rnd(240, 300) : rnd(50, 110), a = (up ? -1 : 1) * rnd(0.004, 0.012);
  const f = x => ky + a * (x - hx) ** 2, xs = [], cand = shuffle([rnd(40, hx - 60), rnd(hx + 50, 640), rnd(40, 640)]);
  if (lv === 1) { const d = Math.min(hx - 40, 640 - hx, rnd(80, 200)); [hx - d, hx + d].forEach(x => { if (f(x) > 15 && f(x) < H - 15) xs.push(x); }); }
  cand.forEach(x => { if (xs.length < 3 && f(x) > 15 && f(x) < H - 15 && xs.every(o => Math.abs(o - x) > 60)) xs.push(x); });
  while (xs.length < 3) { const x = rnd(40, 640); if (f(x) > 15 && f(x) < H - 15 && xs.every(o => Math.abs(o - x) > 50)) xs.push(x); }
  const P = xs.map(x => [x, f(x)]);
  const vertex = Q => { // парабола с вертикальной осью через 3 точки
    const [[x1, y1], [x2, y2], [x3, y3]] = Q, d = (x1 - x2) * (x1 - x3) * (x2 - x3); if (!d) return null;
    const A = (x3 * (y2 - y1) + x2 * (y1 - y3) + x1 * (y3 - y2)) / d, B = (x3 * x3 * (y1 - y2) + x2 * x2 * (y3 - y1) + x1 * x1 * (y2 - y3)) / d, C = (x2 * x3 * (x2 - x3) * y1 + x3 * x1 * (x3 - x1) * y2 + x1 * x2 * (x1 - x2) * y3) / d;
    if (Math.abs(A) < 1e-9) return null; const vx = -B / (2 * A); return { A, B, C, v: [vx, A * vx * vx + B * vx + C] }; };
  return { text: L("Даны три точки параболы с вертикальной осью. Нажмите туда, где её <b>вершина</b>.", "Вертикалдуу огу бар параболанын үч чекити берилген. Анын <b>чокусу</b> турган жерди басыңыз.", "Three points of a parabola with a vertical axis are given. Tap where its <b>vertex</b> is."), h: H,
    draw(g, mark, show) { if (show) { glow(g, MINT, 8); g.strokeStyle = MINT; g.lineWidth = 2; g.beginPath(); for (let x = 0; x <= W; x += 4) { const y = f(x); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); noGlow(g); dot(g, hx, ky, 7, MINT); txt(g, t("exactW"), hx, ky + (up ? -18 : 34), { c: MINT, size: 22 }); }
      P.forEach(p => dot(g, p[0], p[1], 7, WHITE, 12)); if (mark) cross(g, mark[0], mark[1], AMBER); },
    X0: [hx, ky], term: L("вершину параболы", "параболанын чокусун", "the vertex of the parabola"),
    art: L("Пример 19 статьи — форма параболы: по трём точкам показать вершину. Ответ — точка, поэтому оценка по расстоянию до правильной.", "Макаланын 19-мисалы — параболанын формасы: үч чекит боюнча чокусун көрсөтүү. Жооп — чекит, ошондуктан баа туура чекитке чейинки аралык боюнча.", "Example 19 of the article — the shape of a parabola: show the vertex from three points. The answer is a point, so it's marked by distance."),
    steps: [[L("Ось параболы вертикальная, поэтому парабола симметрична относительно вертикальной линии через вершину.", "Параболанын огу вертикалдуу, ошондуктан ал чоку аркылуу өткөн вертикалдуу сызыкка карата симметриялуу.", "The axis is vertical, so the parabola is symmetric about the vertical line through the vertex."), null],
      [L("Две точки на одной высоте лежат симметрично — вершина ровно посередине между ними по горизонтали.", "Бир бийиктиктеги эки чекит симметриялуу жатат — чоку горизонталь боюнча так алардын ортосунда.", "Two points at the same height are symmetric — the vertex is exactly midway between them horizontally."), "x_верш = (x₁ + x₂) / 2"],
      [L("Точно: через три точки проходит ровно одна такая парабола y = ax² + bx + c; вершина при x = −b/(2a).", "Так: үч чекит аркылуу мындай бир гана парабола y = ax² + bx + c өтөт; чокусу x = −b/(2a) болгондо.", "Exactly: exactly one parabola y = ax² + bx + c passes through three points; its vertex is at x = −b/(2a)."), "x = −b / (2a)"]],
    explore(host) {
      const x = explorerShell(host, L("Двигайте три точки — парабола проходит через них, а вершина находится сама. Пунктир — ось симметрии.", "Үч чекитти жылдырыңыз — парабола алар аркылуу өтөт, чокусу өзү табылат. Пунктир — симметрия огу.", "Move the three points — the parabola passes through them and the vertex is found. Dashed: the axis of symmetry."));
      const Q = P.map(p => p.slice()); let focus = -1;
      const draw = () => { const g = prep(x.el, H), r = vertex(Q);
        if (r) { const fy = xx => r.A * xx * xx + r.B * xx + r.C; glow(g, NEON, 8); g.strokeStyle = NEON; g.lineWidth = 2.5; g.beginPath(); let started = false; for (let xx = 0; xx <= W; xx += 3) { const y = fy(xx); if (y < -50 || y > H + 50) { started = false; continue; } started ? g.lineTo(xx, y) : g.moveTo(xx, y); started = true; } g.stroke(); noGlow(g);
          g.setLineDash([5, 6]); g.strokeStyle = focus >= 0 ? AMBER : MUTED; g.lineWidth = 1.5; g.beginPath(); g.moveTo(r.v[0], 0); g.lineTo(r.v[0], H); g.stroke(); g.setLineDash([]);
          if (focus === 1) { const y = Q[0][1], disc = r.B * r.B - 4 * r.A * (r.C - y); if (disc >= 0) { const x2 = (-r.B + Math.sqrt(disc)) / (2 * r.A), x1 = (-r.B - Math.sqrt(disc)) / (2 * r.A); g.strokeStyle = AMBER; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x1, y); g.lineTo(x2, y); g.stroke(); dot(g, x1, y, 5, AMBER); dot(g, x2, y, 5, AMBER); } }
          dot(g, r.v[0], r.v[1], 9, MINT, 14); }
        Q.forEach(p => dot(g, p[0], p[1], 10, WHITE, 12));
        x.cap.innerHTML = r ? L(`Вершина: (<b>${Math.round(r.v[0])}</b>; <b>${Math.round(r.v[1])}</b>)`, `Чокусу: (<b>${Math.round(r.v[0])}</b>; <b>${Math.round(r.v[1])}</b>)`, `Vertex: (<b>${Math.round(r.v[0])}</b>; <b>${Math.round(r.v[1])}</b>)`) : "—";
      };
      draggable(x.el, () => Q.map((p, i) => ({ x: p[0], y: p[1], id: i })), (i, mx, my) => { Q[i] = [Math.max(10, Math.min(W - 10, mx)), Math.max(10, Math.min(H - 10, my))]; draw(); });
      draw(); return { focus(i) { focus = i; draw(); } };
    } };
}};

/* ---------- примеры перед первой задачей вида (статья: «демонстрировать примеры» лучше, чем объяснять текстом) ---------- */
const EX = {
  segment: { h: 120, text: () => L("Так выглядят ¼, ½ и ¾ отрезка.", "Кесиндинин ¼, ½ жана ¾ бөлүгү мындай көрүнөт.", "This is what ¼, ½ and ¾ of the segment look like."),
    draw(g) { const X = v => SEG.L + v * (SEG.R - SEG.L), y = 60; g.strokeStyle = NEON; g.lineWidth = 2; g.beginPath(); g.moveTo(SEG.L, y); g.lineTo(SEG.R, y); g.stroke(); [[0, "0"], [.25, "0,25"], [.5, "0,5"], [.75, "0,75"], [1, "1"]].forEach(([v, s]) => { g.beginPath(); g.moveTo(X(v), y - 10); g.lineTo(X(v), y + 10); g.stroke(); txt(g, LANG === "en" ? s.replace(",", ".") : s, X(v), y + 40, { size: 22, c: WHITE }); }); } },
  angle: { h: 170, text: () => L("Образцы из статьи: угол 10° и угол 90°.", "Макаладагы үлгүлөр: 10° жана 90° бурч.", "Samples from the article: a 10° angle and a 90° angle."),
    draw(g) { [[170, 10], [480, 90]].forEach(([cx, d]) => { const r = d * Math.PI / 180, y = 140, Lr = 120; g.strokeStyle = NEON; g.lineWidth = 2.5; g.beginPath(); g.moveTo(cx + Lr, y); g.lineTo(cx, y); g.lineTo(cx + Lr * Math.cos(r), y - Lr * Math.sin(r)); g.stroke(); g.strokeStyle = MUTED; g.lineWidth = 1; g.beginPath(); g.arc(cx, y, 34, -r, 0); g.stroke(); txt(g, d + "°", cx + 150, y - 20, { size: 26, c: WHITE }); }); } },
  area: { h: 150, text: () => L("Здесь в фигуру помещается ровно 6 прямоугольников — ответ 6.", "Бул жерде фигурага так 6 тик бурчтук батат — жооп 6.", "Exactly 6 rectangles fit here — the answer is 6."),
    draw(g) { const rw = 46, rh = 30; g.strokeStyle = WHITE; g.lineWidth = 1.5; g.strokeRect(36, 36, rw, rh); txt(g, "= 1", 92, 58, { size: 22, c: WHITE, align: "left" }); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { g.fillStyle = tint(.25); g.fillRect(300 + i * rw, 40 + j * rh, rw - 2, rh - 2); } g.strokeStyle = NEON; g.lineWidth = 2.5; g.strokeRect(300, 40, 3 * rw - 2, 2 * rh - 2); txt(g, "= 6", 300 + 3 * rw + 14, 80, { size: 26, c: NEON, align: "left" }); } },
  mass: { h: 160, text: () => L("Центр двух точек — посередине; трёх — в точке пересечения медиан треугольника.", "Эки чекиттин борбору — ортосунда; үчөөнүкү — үч бурчтуктун медианаларынын кесилишинде.", "The centre of two points is the midpoint; of three — where the triangle's medians meet."),
    draw(g) { const A = [[60, 120], [260, 50]]; A.forEach(p => dot(g, p[0], p[1], 6, WHITE)); dot(g, 160, 85, 7, MINT); const B = [[400, 130], [620, 120], [500, 30]]; B.forEach(p => dot(g, p[0], p[1], 6, WHITE)); g.strokeStyle = minT(.4); g.lineWidth = 1; B.forEach((p, i) => { const q = B[(i + 1) % 3], r = B[(i + 2) % 3]; g.beginPath(); g.moveTo(...p); g.lineTo((q[0] + r[0]) / 2, (q[1] + r[1]) / 2); g.stroke(); }); dot(g, 506.7, 93.3, 7, MINT); } },
  triangle: { h: 170, text: () => L("Стороны 3 и 4 под углом 90° дают третью сторону 5 (Пифагор).", "90° бурч менен 3 жана 4 жактары үчүнчү жакты 5 кылат (Пифагор).", "Sides 3 and 4 at 90° give a third side of 5 (Pythagoras)."),
    draw(g) { const s = 30, o = [240, 128], P = [o, [o[0] + 4 * s, o[1]], [o[0], o[1] - 3 * s]]; g.strokeStyle = NEON; g.lineWidth = 2.5; g.beginPath(); g.moveTo(...P[1]); g.lineTo(...P[0]); g.lineTo(...P[2]); g.stroke(); g.strokeStyle = AMBER; g.beginPath(); g.moveTo(...P[1]); g.lineTo(...P[2]); g.stroke(); g.strokeStyle = MUTED; g.lineWidth = 1; g.strokeRect(o[0], o[1] - 14, 14, 14); txt(g, "4", o[0] + 2 * s, o[1] + 26, { size: 22, c: NEON }); txt(g, "3", o[0] - 18, o[1] - 1.5 * s + 8, { size: 22, c: NEON }); txt(g, "5", o[0] + 2 * s + 22, o[1] - 1.5 * s - 8, { size: 24, c: AMBER, w: 500 }); } },
  cubic: { h: 90, text: () => L("x³ + x = 10 → x = 2, ведь 8 + 2 = 10. Для больших чисел слагаемое x почти не влияет.", "x³ + x = 10 → x = 2, анткени 8 + 2 = 10. Чоң сандарда x кошулуучусу дээрлик таасир этпейт.", "x³ + x = 10 → x = 2, since 8 + 2 = 10. For big numbers the x term barely matters."),
    draw(g) { txt(g, "x³ + x = 10   →   x = 2", 340, 56, { size: 34, c: WHITE, w: 300 }); } },
  average: { h: 90, text: () => L("Числа 2, 2, 2, 10: середина крайних — 6, а среднее — всего 4.", "2, 2, 2, 10 сандары: четтердин ортосу — 6, ал эми орточо — болгону 4.", "Numbers 2, 2, 2, 10: the middle of the extremes is 6, but the average is only 4."),
    draw(g) { txt(g, "2  2  2  10   →   (2+2+2+10) ÷ 4 = 4", 340, 56, { size: 28, c: WHITE, w: 300 }); } },
  broken: { h: 120, text: () => L("Ломаная из двух звеньев по 1 единице — длина 2.", "Ар бири 1 бирдиктен турган эки звенолуу сынык сызык — узундугу 2.", "A broken line of two 1-unit segments has length 2."),
    draw(g) { g.strokeStyle = WHITE; g.lineWidth = 3; g.beginPath(); g.moveTo(40, 30); g.lineTo(110, 30); g.stroke(); txt(g, "= 1", 120, 38, { size: 22, c: WHITE, align: "left" }); g.strokeStyle = NEON; g.beginPath(); g.moveTo(300, 100); g.lineTo(350, 50); g.lineTo(420, 50); g.stroke(); txt(g, "= 2", 440, 80, { size: 26, c: NEON, align: "left" }); } },
  stdev: { h: 110, text: () => L("Числа 4 и 6: среднее 5, каждое отличается на 1 — σ = 1.", "4 жана 6 сандары: орточо 5, ар бири 1ге айырмаланат — σ = 1.", "Numbers 4 and 6: mean 5, each is 1 away — σ = 1."),
    draw(g) { const X = v => 140 + (v - 3) * 100; g.strokeStyle = WHITE; g.lineWidth = 2; g.beginPath(); g.moveTo(X(3), 70); g.lineTo(X(7), 70); g.stroke(); dot(g, X(4), 60, 7, WHITE); dot(g, X(6), 60, 7, WHITE); g.strokeStyle = AMBER; g.beginPath(); g.moveTo(X(5), 30); g.lineTo(X(5), 76); g.stroke(); [3, 4, 5, 6, 7].forEach(v => txt(g, v, X(v), 100, { size: 18 })); txt(g, "σ = 1", X(7) + 30, 66, { size: 24, c: NEON, align: "left" }); } },
  stone: { h: 90, text: () => L("Брошенный со скоростью 10 м/с камень поднимается примерно на 5 м.", "10 м/с ылдамдык менен ыргытылган таш болжол менен 5 м көтөрүлөт.", "A stone thrown at 10 m/s rises about 5 m."),
    draw(g) { txt(g, L("10 м/с  →  ≈ 5 м", "10 м/с  →  ≈ 5 м", "10 m/s  →  ≈ 5 m"), 340, 56, { size: 34, c: WHITE, w: 300 }); } },
  parabola: { h: 150, text: () => L("Две точки на одной высоте — вершина ровно посередине между ними.", "Бир бийиктиктеги эки чекит — чоку так алардын ортосунда.", "Two points at the same height — the vertex is exactly between them."),
    draw(g) { g.strokeStyle = tint(.6); g.lineWidth = 2; g.beginPath(); for (let x = 140; x <= 540; x += 4) { const y = 30 + 0.003 * (x - 340) ** 2; x === 140 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); dot(g, 200, 30 + .003 * 140 ** 2, 6, WHITE); dot(g, 480, 30 + .003 * 140 ** 2, 6, WHITE); g.setLineDash([4, 5]); g.strokeStyle = AMBER; g.beginPath(); g.moveTo(200, 30 + .003 * 140 ** 2); g.lineTo(480, 30 + .003 * 140 ** 2); g.moveTo(340, 20); g.lineTo(340, 140); g.stroke(); g.setLineDash([]); dot(g, 340, 30, 7, MINT); } },
};
Object.keys(EX).forEach(k => { if (RANDOM_TASKS[k]) RANDOM_TASKS[k].example = EX[k]; });

/* =========================================================
   «Горячо — холодно» (часть 1 статьи): почти симметричный рисунок без одной точки
   ========================================================= */
const HOT = { pts: [], miss: null, done: false, near: 0 };
function hotNew() {
  const n = 7, ax = 340; HOT.pts = []; HOT.done = false; HOT.near = 0;
  for (let i = 0; i < n; i++) { const p = [ax - rnd(30, 280), rnd(30, 250)]; HOT.pts.push(p, [2 * ax - p[0], p[1]]); }
  const k = Math.floor(Math.random() * HOT.pts.length); HOT.miss = HOT.pts.splice(k, 1)[0]; hotDraw(); $("hotRes").textContent = "";
}
function hotDraw(cur) {
  const g = prep($("hot"), 280), b = .35 + .65 * HOT.near, c = THEME === "light" ? `rgba(2,132,199,${b})` : `rgba(56,189,248,${b})`;
  g.setLineDash([3, 7]); g.strokeStyle = tint(.25); g.lineWidth = 1; g.beginPath(); g.moveTo(340, 10); g.lineTo(340, 270); g.stroke(); g.setLineDash([]);
  HOT.pts.forEach(p => dot(g, p[0], p[1], 8, c, 6 + 20 * HOT.near));
  if (cur && !HOT.done) { const hue = 220 - 200 * HOT.near; g.strokeStyle = `hsla(${hue},90%,60%,.9)`; g.lineWidth = 3; g.beginPath(); g.arc(cur[0], cur[1], 18 + 10 * HOT.near, 0, 7); g.stroke(); }
  if (HOT.done) { dot(g, HOT.miss[0], HOT.miss[1], 10, MINT, 24); }
}
(() => {
  const el = $("hot"); if (!el) return;
  const move = e => { if (HOT.done) return; const p = toCanvas(el, e), d = Math.hypot(p[0] - HOT.miss[0], p[1] - HOT.miss[1]); HOT.near = Math.max(0, 1 - d / 300); hotDraw(p);
    $("hotRes").textContent = t(HOT.near > .9 ? "hot" : HOT.near > .6 ? "warm" : "cold"); $("hotRes").className = "hot-res " + (HOT.near > .9 ? "h" : HOT.near > .6 ? "w" : "c"); };
  el.addEventListener("pointermove", move);
  el.addEventListener("pointerdown", e => { if (HOT.done) return hotNew(); move(e); const p = toCanvas(el, e); if (Math.hypot(p[0] - HOT.miss[0], p[1] - HOT.miss[1]) < 30) { HOT.done = true; HOT.near = 1; hotDraw(); $("hotRes").textContent = t("foundIt"); $("hotRes").className = "hot-res h"; } });
  $("hotNew").onclick = hotNew;
})();
