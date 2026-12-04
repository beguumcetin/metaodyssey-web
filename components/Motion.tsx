"use client";

import { useEffect } from "react";

/**
 * All decorative motion from the original page, run once after hydration.
 * It only touches static, server-rendered markup (classes, inline transforms,
 * canvases), never content React re-renders. Skipped for reduced motion.
 */
export function Motion() {
  useEffect(() => {
    // always open at the top
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (location.hash) {
      try {
        history.replaceState(null, "", location.pathname + location.search);
      } catch {}
    }
    scrollTo(0, 0);

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.classList.remove("intro-on");
      return;
    }
    const stop = startMotion();
    return stop;
  }, []);
  return null;
}

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const $ = <T extends Element = HTMLElement>(sel: string) => document.querySelector(sel) as T;
const $$ = <T extends Element = HTMLElement>(sel: string) => [...document.querySelectorAll<T>(sel)];

function startMotion(): () => void {
  let alive = true;
  const cleanups: (() => void)[] = [];
  const loop = (fn: () => void) => {
    const f = () => {
      if (!alive) return;
      fn();
      requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  };
  const on = <K extends keyof WindowEventMap>(type: K, fn: (e: WindowEventMap[K]) => void, opts?: AddEventListenerOptions) => {
    addEventListener(type, fn, opts);
    cleanups.push(() => removeEventListener(type, fn));
  };
  const observe = (cb: IntersectionObserverCallback, el: Element, opts?: IntersectionObserverInit) => {
    const io = new IntersectionObserver(cb, opts);
    io.observe(el);
    cleanups.push(() => io.disconnect());
    return io;
  };
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const vh = () => innerHeight;

  /* ---- golden dust in the hero ---- */
  {
    const cv = $<HTMLCanvasElement>("#dust");
    const ctx = cv.getContext("2d")!;
    const hero = $(".hero");
    type P = { x: number; y: number; r: number; vx: number; vy: number; a: number; s: number };
    let W = 0, H = 0, P: P[] = [], run = true;
    const size = () => {
      W = hero.clientWidth;
      H = hero.clientHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(90, (W * H) / 14000));
      P = Array.from({ length: n }, () => ({
        x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.6 + 0.3,
        vx: (Math.random() - 0.5) * 0.12, vy: -(Math.random() * 0.25 + 0.05),
        a: Math.random() * Math.PI * 2, s: Math.random() * 0.02 + 0.006,
      }));
    };
    size();
    on("resize", size);
    observe((e) => (run = e[0].isIntersecting), hero);
    loop(() => {
      if (!run) return;
      ctx.clearRect(0, 0, W, H);
      for (const p of P) {
        p.x += p.vx; p.y += p.vy; p.a += p.s;
        if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W; }
        if (p.x < -5) p.x = W + 5;
        if (p.x > W + 5) p.x = -5;
        const al = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(p.a));
        ctx.beginPath();
        ctx.fillStyle = `rgba(243,220,170,${al})`;
        ctx.shadowColor = "rgba(230,162,37,.9)";
        ctx.shadowBlur = 6 * p.r;
        ctx.arc(p.x, p.y, p.r, 0, 7);
        ctx.fill();
      }
    });
  }

  /* ---- reveal on scroll: only what starts below the fold; everything shows after 12 s ---- */
  {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.remove("pending"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    cleanups.push(() => io.disconnect());
    $$("main .sec .head, .three > div, .goal, .stage, .dayview, .halls, .arch, .org, .entry, .checks li, .doc, footer .wrap > *").forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight) {
        el.classList.add("reveal", "pending");
        const sib = [...el.parentElement!.children].indexOf(el);
        el.style.transitionDelay = Math.min(sib, 6) * 0.08 + "s";
        io.observe(el);
      }
    });
    $$(".sec .divider").forEach((d) => {
      if (d.getBoundingClientRect().top > innerHeight) { d.classList.add("pending"); io.observe(d); }
    });
    const t = setTimeout(() => $$(".reveal.pending,.divider.pending").forEach((el) => el.classList.remove("pending")), 12000);
    cleanups.push(() => clearTimeout(t));
    const st = $(".stages");
    observe((es, o) => es.forEach((e) => { if (e.isIntersecting) { st.classList.add("lit"); o.disconnect(); } }), st, { threshold: 0.5 });
  }

  /* ---- hero "walk through the gate", progress bar, marquee, horizontal route ---- */
  const heroPin = $("#heropin");
  {
    const heroBg = $(".hero .bg");
    const heroBody = $(".hero .hero-body");
    const heroOff = $(".hero .official");
    const heroRounds = $(".hero .rounds");
    const shade = document.createElement("div");
    shade.className = "shade";
    heroBg.after(shade);
    cleanups.push(() => shade.remove());
    const prog = $("#progress");
    const gal = $(".hgal");
    const track = $("#track");
    const hprog = $("#hprog");
    let galOn = false;
    const sizeGal = () => {
      galOn = innerWidth > 760;
      gal.classList.toggle("static", !galOn);
      if (galOn) {
        const extra = track.scrollWidth - innerWidth;
        gal.style.height = vh() + Math.max(0, extra) + vh() * 0.25 + "px";
      } else {
        gal.style.height = "";
        track.style.transform = "";
      }
    };
    sizeGal();
    on("resize", sizeGal);

    const mt = $$(".mtrack");
    let mx = 0, vel = 0, lastY = scrollY;
    loop(() => {
      const y = scrollY;
      vel = vel * 0.9 + (y - lastY) * 0.1;
      lastY = y;
      const pr = clamp(y / (heroPin.offsetHeight - vh()));
      heroBg.style.transform = `scale(${1.06 + pr * 0.55})`;
      heroBg.style.animation = "none";
      heroBody.style.transform = `translateY(${-pr * 60}px) scale(${1 + pr * 0.25})`;
      heroBody.style.opacity = String(1 - clamp(pr * 1.6));
      heroOff.style.opacity = heroRounds.style.opacity = String(1 - clamp(pr * 2.2));
      shade.style.opacity = String(clamp(pr * 1.3));
      prog.style.transform = `scaleX(${clamp(y / (document.documentElement.scrollHeight - vh()))})`;
      mx += 0.6 + Math.abs(vel) * 0.35;
      mt.forEach((t) => {
        const w = t.scrollWidth / 2;
        const d = Number(t.dataset.dir);
        const off = (((mx * d) % w) + w) % w;
        t.style.transform = `translateX(${-off}px)`;
      });
      if (galOn) {
        const r = gal.getBoundingClientRect();
        const p = clamp(-r.top / (gal.offsetHeight - vh()));
        const extra = track.scrollWidth - innerWidth;
        track.style.transform = `translateX(${-p * extra}px)`;
        hprog.style.transform = `scaleX(${p})`;
        track.querySelectorAll<HTMLElement>(".hc .ph").forEach((ph) => {
          const cr = ph.parentElement!.getBoundingClientRect();
          const c = (cr.left + cr.width / 2 - innerWidth / 2) / innerWidth;
          ph.style.transform = `translateX(${c * -8}%) scale(1.05)`;
        });
      }
    });
  }

  /* ---- cursor glow + magnetic buttons ---- */
  {
    const glow = $("#glow");
    let gx = innerWidth / 2, gy = innerHeight / 2, tx = gx, ty = gy;
    on("pointermove", (e) => { tx = e.clientX; ty = e.clientY; glow.style.opacity = "1"; }, { passive: true });
    loop(() => {
      gx += (tx - gx) * 0.12;
      gy += (ty - gy) * 0.12;
      glow.style.transform = `translate(${gx}px,${gy}px)`;
    });
    $$(".btn").forEach((b) => {
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      });
      b.addEventListener("pointerleave", () => (b.style.transform = ""));
    });
  }

  /* ---- constellation behind the project section ---- */
  {
    const sc = $<HTMLCanvasElement>("#stars");
    const sx = sc.getContext("2d")!;
    const psec = $(".project");
    type S = { x: number; y: number; vx: number; vy: number; r: number };
    let SW = 0, SH = 0, S: S[] = [], sOn = false;
    const mouse = { x: -999, y: -999 };
    const sSize = () => {
      SW = psec.clientWidth;
      SH = psec.clientHeight;
      sc.width = SW * dpr;
      sc.height = SH * dpr;
      sx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(110, (SW * SH) / 16000));
      S = Array.from({ length: n }, () => ({
        x: Math.random() * SW, y: Math.random() * SH,
        vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25, r: Math.random() * 1.4 + 0.5,
      }));
    };
    sSize();
    on("resize", sSize);
    psec.addEventListener("pointermove", (e) => {
      const r = psec.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    });
    psec.addEventListener("pointerleave", () => (mouse.x = mouse.y = -999));
    observe((e) => (sOn = e[0].isIntersecting), psec);
    loop(() => {
      if (!sOn) return;
      sx.clearRect(0, 0, SW, SH);
      for (const p of S) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > SW) p.vx *= -1;
        if (p.y < 0 || p.y > SH) p.vy *= -1;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 140) { p.x += (dx / d) * 0.8; p.y += (dy / d) * 0.8; }
      }
      for (let i = 0; i < S.length; i++) {
        for (let j = i + 1; j < S.length; j++) {
          const a = S[i], b = S[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) {
            sx.strokeStyle = `rgba(230,162,37,${(1 - d / 130) * 0.28})`;
            sx.lineWidth = 0.7;
            sx.beginPath(); sx.moveTo(a.x, a.y); sx.lineTo(b.x, b.y); sx.stroke();
          }
        }
        const md = Math.hypot(S[i].x - mouse.x, S[i].y - mouse.y);
        if (md < 180) {
          sx.strokeStyle = `rgba(243,220,170,${(1 - md / 180) * 0.5})`;
          sx.beginPath(); sx.moveTo(S[i].x, S[i].y); sx.lineTo(mouse.x, mouse.y); sx.stroke();
        }
      }
      for (const p of S) {
        sx.beginPath(); sx.fillStyle = "rgba(243,220,170,.85)"; sx.arc(p.x, p.y, p.r, 0, 7); sx.fill();
      }
    });
  }

  /* ---- headings appear word by word ---- */
  {
    const splitWords = (el: Node) => {
      [...el.childNodes].forEach((c) => {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          (c.textContent ?? "").split(/(\s+)/).forEach((t) => {
            if (!t) return;
            if (/^\s+$/.test(t)) frag.appendChild(document.createTextNode(t));
            else {
              const w = document.createElement("span");
              w.className = "w";
              w.textContent = t;
              frag.appendChild(w);
            }
          });
          (c as ChildNode).replaceWith(frag);
        } else if (c.nodeType === 1 && !(c as Element).classList.contains("w")) splitWords(c);
      });
    };
    $$("main h2").forEach((h) => {
      splitWords(h);
      h.querySelectorAll<HTMLElement>(".w").forEach((w, k) => (w.style.transitionDelay = k * 0.07 + "s"));
      if (h.getBoundingClientRect().top > innerHeight * 0.85) {
        h.classList.add("split-wait");
        observe((es, o) => { if (es[0].isIntersecting) { h.classList.remove("split-wait"); o.disconnect(); } }, h, { rootMargin: "0px 0px -12% 0px" });
      }
    });
    const arch = $(".arch");
    arch.classList.add("wipe");
    if (arch.getBoundingClientRect().top > innerHeight) {
      arch.classList.add("pending");
      arch.classList.remove("reveal");
      observe((es, o) => { if (es[0].isIntersecting) { arch.classList.remove("pending"); o.disconnect(); } }, arch, { threshold: 0.25 });
    }
    const t = setTimeout(() => $$(".split-wait").forEach((h) => h.classList.remove("split-wait")), 6000);
    cleanups.push(() => clearTimeout(t));
  }

  /* ---- opening: stars gather into the logo ---- */
  cleanups.push(playIntro());

  /* ---- logo tilts with the pointer and grows with the scroll ---- */
  {
    const logoImg = $(".hero h1 img");
    let lx = 0, ly = 0, tlx = 0, tly = 0;
    $(".hero").addEventListener("pointermove", (e) => {
      tlx = e.clientX / innerWidth - 0.5;
      tly = e.clientY / innerHeight - 0.5;
    });
    loop(() => {
      lx += (tlx - lx) * 0.08;
      ly += (tly - ly) * 0.08;
      const pr = clamp(scrollY / (heroPin.offsetHeight - vh()));
      logoImg.style.transform = `perspective(900px) rotateY(${lx * 14}deg) rotateX(${-ly * 10}deg) scale(${1 + pr * 0.5})`;
    });
  }

  /* ---- stat counters ---- */
  {
    const statIO = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        statIO.unobserve(e.target);
        const b = e.target as HTMLElement, to = Number(b.dataset.to), t0 = performance.now();
        const step = (t: number) => {
          const p = Math.min(1, (t - t0) / 1600);
          b.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 4))));
          if (p < 1 && alive) requestAnimationFrame(step);
        };
        step(t0);
      }),
      { threshold: 0.6 },
    );
    cleanups.push(() => statIO.disconnect());
    $$(".stats b").forEach((b) => { b.textContent = "0"; statIO.observe(b); });
  }

  /* ---- Instagram fan opens by itself ---- */
  {
    const fan = $("#fan");
    observe((es, o) => { if (es[0].isIntersecting) { setTimeout(() => fan.classList.add("spread"), 300); o.disconnect(); } }, fan, { threshold: 0.4 });
  }

  return () => {
    alive = false;
    cleanups.forEach((c) => c());
  };
}

function playIntro(): () => void {
  const root = document.documentElement;
  root.classList.add("intro-on");
  const ov = document.createElement("div");
  ov.id = "intro2";
  ov.setAttribute("aria-hidden", "true");
  ov.innerHTML =
    '<canvas></canvas><div class="i2-sub">Erasmus+ · Manisa · <span class="num">13–20.12.2026</span></div>' +
    '<button type="button" class="i2-skip"><span class="tr">Geç</span><span class="en">Skip</span></button>';
  document.body.appendChild(ov);
  const cv = ov.querySelector("canvas")!;
  const c = cv.getContext("2d")!;
  const dd = Math.min(devicePixelRatio || 1, 2);
  const W = innerWidth, H = innerHeight;
  cv.width = W * dd;
  cv.height = H * dd;
  c.setTransform(dd, 0, 0, dd, 0, 0);
  const bgStars = Array.from({ length: 140 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.1 + 0.2, p: Math.random() * 6 }));
  type Pt = { tx: number; ty: number; sx: number; sy: number; r: number; dl: number; sp: number };
  const pts: Pt[] = [];
  let t0 = 0, ended = false, rect: { x: number; y: number; w: number; h: number } | null = null;
  const img = new Image();
  const h1 = document.querySelector<HTMLElement>(".hero h1")!;

  const end = () => {
    if (ended) return;
    ended = true;
    h1.style.animation = "none";
    root.classList.remove("intro-on");
    ov.classList.add("out");
    setTimeout(() => ov.remove(), 1000);
  };
  ov.addEventListener("click", end);
  const fallback = setTimeout(end, 7000);
  img.onerror = end;
  img.onload = () => {
    const r = h1.querySelector("img")!.getBoundingClientRect();
    let w = r.width, x0 = r.left, y0 = r.top;
    if (!w || r.top > H || r.bottom < 0) {
      w = Math.min(860, W * 0.84);
      x0 = (W - w) / 2;
      y0 = H * 0.42 - (w * img.height) / img.width / 2;
    }
    const h = (w * img.height) / img.width;
    rect = { x: x0, y: y0, w, h };
    const sw = Math.max(1, Math.round(w)), sh = Math.max(1, Math.round(h));
    const oc = document.createElement("canvas");
    oc.width = sw;
    oc.height = sh;
    const ox = oc.getContext("2d")!;
    ox.drawImage(img, 0, 0, sw, sh);
    let data: Uint8ClampedArray;
    try {
      data = ox.getImageData(0, 0, sw, sh).data;
    } catch {
      end();
      return;
    }
    const step = Math.max(2, Math.round(w / 300));
    for (let y = 0; y < sh; y += step)
      for (let x = 0; x < sw; x += step) {
        if (data[(y * sw + x) * 4 + 3] > 150) {
          const a = Math.random() * Math.PI * 2, R = Math.max(W, H) * (0.35 + Math.random() * 0.5);
          pts.push({ tx: x0 + x, ty: y0 + y, sx: W / 2 + Math.cos(a) * R, sy: H / 2 + Math.sin(a) * R, r: Math.random() + 0.7, dl: Math.random() * 0.6, sp: (Math.random() - 0.5) * 1.2 });
        }
      }
    t0 = performance.now();
    requestAnimationFrame(draw);
  };
  img.src = "/assets/metaodyssey_logo_dark.png";
  const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

  function draw(now: number) {
    if (ended) return;
    const t = (now - t0) / 1000;
    c.clearRect(0, 0, W, H);
    for (const s of bgStars) {
      c.globalAlpha = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t * 2 + s.p));
      c.fillStyle = "#f3dcaa";
      c.beginPath(); c.arc(s.x, s.y, s.r, 0, 7); c.fill();
    }
    const lg = Math.max(0, Math.min(1, (t - 2.25) / 0.6));
    c.globalAlpha = 1;
    c.shadowColor = "rgba(230,162,37,.9)";
    for (const p of pts) {
      const q = ease(Math.max(0, Math.min(1, (t - p.dl) / 1.7)));
      const sw = (1 - q) * p.sp * 120;
      const x = p.sx + (p.tx - p.sx) * q + Math.sin(q * Math.PI) * sw;
      const y = p.sy + (p.ty - p.sy) * q + Math.cos(q * Math.PI) * sw * 0.3;
      c.shadowBlur = q < 1 ? 8 : 4;
      c.globalAlpha = (0.35 + 0.65 * q) * (1 - lg * 0.85);
      c.fillStyle = q > 0.97 ? "#fff3d0" : "#f3dcaa";
      c.beginPath(); c.arc(x, y, p.r * (1.6 - q * 0.6), 0, 7); c.fill();
    }
    c.shadowBlur = 0;
    if (lg > 0 && rect) {
      c.globalAlpha = lg;
      c.shadowColor = "rgba(230,162,37,.6)";
      c.shadowBlur = 30 * lg;
      c.drawImage(img, rect.x, rect.y, rect.w, rect.h);
      c.shadowBlur = 0;
      const sx = rect.x - rect.w * 0.2 + rect.w * 1.4 * Math.min(1, (t - 2.4) / 0.9);
      const g = c.createLinearGradient(sx - 60, 0, sx + 60, 0);
      g.addColorStop(0, "rgba(255,240,200,0)");
      g.addColorStop(0.5, "rgba(255,240,200,.55)");
      g.addColorStop(1, "rgba(255,240,200,0)");
      c.globalCompositeOperation = "source-atop";
      c.fillStyle = g;
      c.fillRect(rect.x, rect.y, rect.w, rect.h);
      c.globalCompositeOperation = "source-over";
    }
    c.globalAlpha = 1;
    if (t > 3.5) { end(); return; }
    requestAnimationFrame(draw);
  }

  return () => {
    clearTimeout(fallback);
    ended = true;
    root.classList.remove("intro-on");
    ov.remove();
  };
}
