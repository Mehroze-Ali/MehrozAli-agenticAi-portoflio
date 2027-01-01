import { services } from "@/content/services";

const HINTS = {
  mouse: ["Scroll or drag to turn. Click the front card to open it.", "Click the title to close it."],
  touch: ["Scroll to turn. Tap the front card.", "Tap the title to close it."],
};
const SKIP = new Set(["a", "an", "the", "i", "my", "me", "for", "to", "need", "want", "and", "with", "of", "in", "on", "build", "make"]);
const words = (s: string): string[] => s.toLowerCase().match(/[a-z0-9]+/g) ?? [];
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** The service and the line inside it that best match what was typed. */
function match(typed: string[]) {
  const score = (text: string, weight: number) => {
    const v = words(text);
    return typed.reduce((sum, q) => sum + (v.some(z => z === q || z === q + "s" || z + "s" === q) ? 2 * weight : q.length > 2 && v.some(z => z.startsWith(q)) ? weight : 0), 0);
  };
  let best = { total: 0, card: -1, item: -1 };
  services.forEach((s, card) => {
    const each = s.items.map(t => score(t, 3)), top = Math.max(...each);
    const total = score(s.name, 4) + top + score(s.find, 2) + score(s.tools, 1);
    if (total > best.total) best = { total, card, item: top ? each.indexOf(top) : -1 };
  });
  return best;
}

/** Runs the wheel. The page's scroll position is the only truth: dragging and every button move the page, and the cards follow it. */
export function startWheel(sec: HTMLElement) {
  const one = <T extends HTMLElement>(q: string, from: HTMLElement = sec) => from.querySelector<T>(q)!;
  const all = <T extends HTMLElement>(q: string) => [...sec.querySelectorAll<T>(q)];
  const [CLOSED, OPENED] = matchMedia("(hover: none)").matches ? HINTS.touch : HINTS.mouse;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, N = services.length;
  const ring = one(".ring"), hint = one(".hint"), found = one(".found"), input = one<HTMLInputElement>(".find input");
  const index = all<HTMLButtonElement>(".index button"), [up, dn] = all<HTMLButtonElement>(".turners button");
  // g: pixels open, x and tx: where the glow sits and where it is going
  const cards = all(".card").map(e => ({ e, cover: one<HTMLButtonElement>(".cover", e), inside: one(".inside", e), pad: one(".pad", e), last: {} as Record<string, string>, g: 0, x: 0.5, tx: 0.5 }));
  const off = new AbortController(), on = { signal: off.signal };
  let at = 0, open = -1, goal = -1, pos = 0, pending = false, tilt = [0, 0], raf = 0, wait = 0;
  const turned = [0, 0];

  // the stage is as tall as the smallest screen, so the hiding address bar of a phone does not move the wheel
  const stage = one(".stage"), phone = innerWidth < 1024;
  let tall = stage.offsetHeight, ringTop = ring.offsetTop;
  new ResizeObserver(() => { tall = stage.offsetHeight; ringTop = ring.offsetTop; }).observe(stage);
  const room = () => sec.offsetHeight - stage.offsetHeight;
  const raw = () => clamp(-sec.getBoundingClientRect().top / room(), 0, 1) * (N - 1);

  const shut = () => {
    if (open < 0) return;
    const c = cards[open];
    c.e.classList.remove("is-open");
    c.inside.inert = true;
    c.cover.setAttribute("aria-expanded", "false");
    open = -1;
    hint.textContent = CLOSED;
  };
  const show = (i: number) => {
    shut();
    open = i;
    const c = cards[i];
    c.inside.hidden = false;
    c.e.classList.add("is-open");
    c.inside.inert = false;
    c.cover.setAttribute("aria-expanded", "true");
    hint.textContent = OPENED;
    wake();
  };
  const turn = (to: number, andOpen = false) => {
    const i = clamp(to, 0, N - 1);
    pending = andOpen;
    if (i === at) {
      if (andOpen) show(i);
      return;
    }
    shut();
    goal = i;
    scrollTo({ top: sec.getBoundingClientRect().top + scrollY + (room() * i) / (N - 1), behavior: calm ? "auto" : "smooth" });
  };
  const mark = () => {
    index.forEach((b, i) => b.setAttribute("aria-current", String(i === at)));
    cards.forEach((c, i) => { c.cover.tabIndex = i === at ? 0 : -1; });
    up.disabled = at === 0;
    dn.disabled = at === N - 1;
  };

  // drag to turn, with a mouse or pen; a finger simply scrolls
  let y0 = 0, s0 = 0, down = false, moved = false;
  const grab = (e: PointerEvent) => {
    if (e.pointerType === "touch" || (e.target as Element).closest(".prism, .meta button")) return;
    down = true;
    moved = false;
    y0 = e.clientY;
    s0 = scrollY;
  };
  ring.addEventListener("pointerdown", grab, on);
  one(".grab").addEventListener("pointerdown", grab, on);
  addEventListener("pointermove", e => {
    if (!down) return;
    const d = e.clientY - y0;
    if (Math.abs(d) > 6) moved = true;
    if (moved) scrollTo({ top: s0 - (d * room()) / (N - 1) / 190, behavior: "instant" });
  }, on);
  const release = () => { down = false; setTimeout(() => { moved = false; }, 0); };
  addEventListener("pointerup", release, on);
  addEventListener("pointercancel", release, on);

  cards.forEach((c, i) => {
    c.cover.addEventListener("click", () => {
      if (moved) return;
      if (i !== at) turn(i);
      else if (open === i) shut();
      else show(i);
    }, on);
    c.e.addEventListener("pointermove", e => {
      const b = c.e.getBoundingClientRect();
      c.tx = (e.clientX - b.left) / b.width;
      if (e.pointerType === "touch") return;
      if (i === at) tilt = [(e.clientY - b.top) / b.height - 0.5, c.tx - 0.5];
    }, on);
    c.e.addEventListener("pointerleave", () => { c.tx = 0.5; tilt = [0, 0]; }, on);
  });
  index.forEach((b, i) => b.addEventListener("click", () => turn(i, true), on));
  up.addEventListener("click", () => turn(at - 1), on);
  dn.addEventListener("click", () => turn(at + 1), on);
  addEventListener("keydown", e => {
    if (document.querySelector("dialog[open]")) return;
    if (e.key === "Escape") shut();
    if (e.target !== input && sec.contains(document.activeElement) && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault();
      turn(at + (e.key === "ArrowDown" ? 1 : -1));
    }
  }, on);

  input.addEventListener("input", () => {
    clearTimeout(wait);
    wait = window.setTimeout(() => {
      all(".hit").forEach(e => e.classList.remove("hit"));
      const typed = words(input.value).filter(q => !SKIP.has(q) && q.length > 1);
      if (!typed.length) {
        found.textContent = "";
        return;
      }
      const { card, item } = match(typed);
      if (card < 0) {
        found.textContent = "Not listed, but ask me anyway.";
        return;
      }
      const s = services[card];
      found.textContent = item < 0 ? s.name : `${s.items[item]}, in ${s.name}`;
      if (item >= 0) cards[card].e.querySelectorAll(".items li")[item].classList.add("hit");
      turn(card, true);
    }, 260);
  }, on);

  // write a style only when it really changed: every write makes the browser work
  const put = (c: (typeof cards)[number], name: string, value: string) => {
    if (c.last[name] === value) return;
    c.last[name] = value;
    c.e.style.setProperty(name, value);
  };
  let seen = false, still = 0, before = "";
  const wake = () => { still = 0; if (seen && !raf) raf = requestAnimationFrame(frame); };
  const frame = () => {
    raf = 0;
    const r = raw(), n = Math.round(r), wide = innerWidth > 1120, small = innerWidth <= 620;
    // each card holds for a moment before the next one comes round
    pos += (n + (r - n) * 0.22 - pos) * (calm ? 1 : 0.13);
    if (n !== at) {
      if (open >= 0 && open !== n) shut();
      at = n;
      mark();
    }
    if (goal === at) goal = -1;
    if (pending && goal < 0 && Math.abs(pos - at) < 0.12) {
      pending = false;
      show(at);
    }
    turned.forEach((v, k) => { turned[k] = v + (tilt[k] - v) * 0.12; });

    let push = 0;
    const most = innerHeight - (wide ? (innerHeight <= 880 ? 340 : 260) : innerHeight <= 720 ? 440 : 480);
    cards.forEach((c, i) => {
      const full = i === open ? Math.min(c.pad.offsetHeight, most) : 0;
      c.g += (full - c.g) * (calm ? 1 : 0.14);
      if (Math.abs(full - c.g) < 0.3) c.g = full;
      push += c.g;
    });
    const above = (tall <= 720 ? 150 : 190) - ringTop, below = tall - ringTop;
    cards.forEach((c, i) => {
      const d = i - pos, a = Math.abs(d);
      const y = d * (small ? 200 : 226) + (a > 0.3 ? (clamp(d * 2, -1, 1) * (push - c.g)) / 2 : 0);
      // on phones a card that is under the heading or below the screen is not drawn at all
      const half = 140 + c.g / 2, out = phone && i !== at && (y - half > below || y + half < above);
      put(c, "visibility", a < 3.2 && !out ? "visible" : "hidden");
      if (a >= 3.2 || out) return;
      // on phones the light and fading of all cards change together, twelve times from one card to the next: in between
      // only positions change, which the graphics chip does alone
      const b = phone ? Math.abs(i - Math.round(pos * 12) / 12) : a;
      const near = Math.max(0, 1 - a * 1.6), lit = Math.max(0, 1 - b * 1.6), soft = c.g > 40 ? 0.25 : 1;
      c.x += (c.tx - c.x) * 0.1;
      const side = Math.sin(d * 1.25) * (small ? 14 : 46);
      put(c, "transform", `translate3d(${(-side).toFixed(2)}px,${y.toFixed(2)}px,${(-a * 130).toFixed(1)}px) rotateZ(${clamp(d * 7.5, -9, 9).toFixed(3)}deg) rotateX(${(-d * 9 - turned[0] * near * 9 * soft).toFixed(3)}deg) rotateY(${(turned[1] * near * 12 * soft).toFixed(3)}deg)`);
      put(c, "opacity", Math.max(0, 1 - Math.max(0, b - 0.9) * 0.55 - (push > 40 && b > 0.5 ? 0.35 : 0)).toFixed(3));
      put(c, "z-index", String(20 - Math.round(b * 4)));
      put(c, "--g", `${c.g.toFixed(1)}px`);
      put(c, "--on", lit.toFixed(3));
      put(c, "--lit", (0.5 + lit * 0.5).toFixed(3));
      put(c, "--sx", `${(22 + c.x * 56).toFixed(1)}%`);
      // while a card is open only its title closes it, so what is inside can be used
      const cover = c.g > 2 ? "height:126px;bottom:auto" : "";
      // a closed card has nothing inside to style
      const closed = c.g === 0 && i !== open;
      if (c.inside.hidden !== closed) c.inside.hidden = closed;
      if (c.last.cover !== cover) c.cover.style.cssText = c.last.cover = cover;
    });
    // once nothing has moved for a while the loop rests until the next scroll, touch or click
    const now = cards.map(c => `${c.last.transform}${c.last["--g"]}${c.last["--sx"]}`).join();
    still = now === before ? still + 1 : 0;
    before = now;
    if (seen && still < 20) raf = requestAnimationFrame(frame);
  };
  // draw only while the section is on screen
  const io = new IntersectionObserver(es => {
    seen = es[es.length - 1].isIntersecting;
    wake();
  });
  for (const e of ["scroll", "resize", "pointermove", "click", "keydown"]) addEventListener(e, wake, { ...on, passive: true });
  io.observe(sec);
  mark();
  hint.textContent = CLOSED;

  return () => {
    off.abort();
    io.disconnect();
    clearTimeout(wait);
    cancelAnimationFrame(raf);
  };
}
