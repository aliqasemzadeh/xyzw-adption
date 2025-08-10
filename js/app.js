(function(){
  'use strict';

  const $ = (sel) => document.querySelector(sel);

  const el = {
    x: $('#x'),
    y: $('#y'),
    z: $('#z'),
    w: $('#w'),
    x2: $('#x2'),
    msg: $('#message'),
    xp: $('#xp'),
    yp: $('#yp'),
    zp: $('#zp'),
    wp: $('#wp'),
    k: $('#k'),
    t: $('#t'),
    a: $('#a'),
    b: $('#b'),
    c: $('#c'),
    y2: $('#y2'),
    z2: $('#z2'),
    w2: $('#w2'),
    total2: $('#total2'),
    calcBtn: $('#calc-btn'),
    resetBtn: $('#reset-btn'),
  };

  function parse(n) {
    const v = Number(n.value);
    return Number.isFinite(v) ? v : NaN;
  }

  function fmt(n) {
    if (!Number.isFinite(n)) return '-';
    // show up to 2 decimals, trim trailing zeros
    const s = n.toFixed(2);
    return s.replace(/\.00$/, '').replace(/(\.\d*[1-9])0$/, '$1');
  }

  function calc() {
    el.msg.textContent = '';

    let X = parse(el.x);
    let Y = parse(el.y);
    let Z = parse(el.z);
    let W = parse(el.w);
    let X2 = parse(el.x2);

    if ([X, Y, Z, W, X2].some((v) => !Number.isFinite(v))) {
      el.msg.textContent = 'Please enter valid numbers for all fields.';
      return;
    }
    if ([X, Y, Z, W, X2].some((v) => v < 0)) {
      el.msg.textContent = 'Values must be non-negative.';
      return;
    }

    // 15% profit per item
    const PROFIT = 0.15;
    const Xp = X * (1 + PROFIT);
    const Yp = Y * (1 + PROFIT);
    const Zp = Z * (1 + PROFIT);
    const Wp = W * (1 + PROFIT);
    const K = Xp + Yp + Zp + Wp; // sum with profit

    // Display profit-added values
    el.xp.textContent = fmt(Xp);
    el.yp.textContent = fmt(Yp);
    el.zp.textContent = fmt(Zp);
    el.wp.textContent = fmt(Wp);
    el.k.textContent = fmt(K);

    const sumYZW = Y + Z + W;
    const R = K - X2; // remaining total for Y2+Z2+W2

    if (sumYZW === 0) {
      if (Math.abs(R) < 1e-9) {
        // Any t works; define t = 0 for determinism
        el.t.textContent = '0';
        el.a.textContent = '0';
        el.b.textContent = '0';
        el.c.textContent = '0';
        el.y2.textContent = '0';
        el.z2.textContent = '0';
        el.w2.textContent = '0';
        el.total2.textContent = fmt(X2);
      } else {
        el.msg.textContent = 'Y + Z + W is zero, cannot adjust to meet K unless X2 equals K.';
        el.t.textContent = '-';
        el.a.textContent = '-';
        el.b.textContent = '-';
        el.c.textContent = '-';
        el.y2.textContent = '-';
        el.z2.textContent = '-';
        el.w2.textContent = '-';
        el.total2.textContent = fmt(X2);
      }
      return;
    }

    const t = R / sumYZW; // a=b=c=t

    // Warnings for extreme values
    if (!Number.isFinite(t)) {
      el.msg.textContent = 'Cannot compute t. Check inputs.';
      return;
    }
    if (t < 0) {
      el.msg.textContent = 'Warning: t is negative, adapted Y2/Z2/W2 will be negative. Check if X2 is too large.';
    }

    const Y2 = t * Y;
    const Z2 = t * Z;
    const W2 = t * W;

    el.t.textContent = fmt(t);
    el.a.textContent = fmt(t);
    el.b.textContent = fmt(t);
    el.c.textContent = fmt(t);

    el.y2.textContent = fmt(Y2);
    el.z2.textContent = fmt(Z2);
    el.w2.textContent = fmt(W2);

    const total2 = X2 + Y2 + Z2 + W2;
    el.total2.textContent = fmt(total2);
  }

  function resetOutputs(){
    el.msg.textContent = '';
    ['xp','yp','zp','wp','k','t','a','b','c','y2','z2','w2','total2'].forEach(id=>{
      el[id].textContent = '-';
    });
  }

  // Event listeners
  if (el.calcBtn) el.calcBtn.addEventListener('click', calc);
  if (el.resetBtn) el.resetBtn.addEventListener('click', resetOutputs);

  // Auto-calc on load with defaults
  window.addEventListener('DOMContentLoaded', calc);
})();
