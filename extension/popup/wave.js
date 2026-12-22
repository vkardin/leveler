// Последние секунды звука: верхняя строка — как было, нижняя — как слышно после Leveler.
// Уровни берутся с индикаторов «До» и «После», отдельного захвата звука нет.
(() => {
  const canvas = document.getElementById('wave');
  const pre = document.getElementById('mPre');
  const post = document.getElementById('mPost');
  const STEP = 7, BAR = 4, TICK = 90;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const history = [];
  const level = (el) => { const m = /scaleX\(([\d.]+)/.exec(el.style.transform); return m ? Math.min(1, Number(m[1])) : 0; };

  function draw() {
    const w = canvas.clientWidth, h = canvas.clientHeight, k = devicePixelRatio || 1;
    if (!w) return;
    if (canvas.width !== Math.round(w * k)) { canvas.width = Math.round(w * k); canvas.height = Math.round(h * k); }
    const g = canvas.getContext('2d');
    g.setTransform(k, 0, 0, k, 0, 0);
    g.clearRect(0, 0, w, h);
    g.fillStyle = getComputedStyle(canvas).color;
    const label = 15, row = (h - label * 2 - 10) / 2;
    const names = [pre, post].map((el) => el.closest('.meter').querySelector('span').textContent);
    g.font = '500 13px ' + getComputedStyle(document.body).fontFamily;
    g.textBaseline = 'top';
    names.forEach((name, i) => g.fillText(name, 18, i * (label + row + 10)));
    for (let i = 0; i * STEP < w; i++) {
      const pair = history[history.length - 1 - i] || [0, 0];
      const x = w - (i + 1) * STEP + (STEP - BAR) / 2;
      pair.forEach((v, n) => {
        const y = Math.max(2, Math.pow(v, 2.6) * row);
        g.globalAlpha = n ? 1 : .5;
        g.fillRect(x, n * (label + row + 10) + label + (row - y) / 2, BAR, y);
      });
    }
    g.globalAlpha = 1;
  }
  setInterval(() => {
    if (document.hidden) return;
    history.push([level(pre), level(post)]);
    if (history.length > 80) history.shift();
    draw();
  }, calm ? 1000 : TICK);
  draw();
})();
