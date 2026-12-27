/* Nocturne Laundry Card for Home Assistant: an animated washer and dryer.
   No dependencies. MIT license. */
(() => {
const VERSION = "1.0.0", HOLD = 500, MEM = 6000, ARM = 3500, PEND = {};
const BAD = ["unavailable", "unknown"];
const LOOK = { name: "appearance", selector: { select: { mode: "dropdown", options: [{ value: "auto", label: "Follow Home Assistant" }, { value: "light", label: "Always light" }, { value: "dark", label: "Always dark" }] } } };
const css = `
:host{display:block;--ink:#0a0e18;--tx:#eef1f8;--mu:#a3aec2;--ln:rgba(190,208,255,.13);--sf:rgba(150,175,235,.07);--am:#ffb95e;--te:#56d6c9;--ok:#6fdc9a;--al:#ff7a6b;--bl:#7fb2ff;color:var(--tx);font-family:var(--ha-font-family-body,Roboto,system-ui,sans-serif)}
*{box-sizing:border-box}
ha-card{display:block;overflow:hidden;position:relative;border-radius:24px;border:1px solid var(--ln);background:linear-gradient(180deg,#141b2c,#0f1523);box-shadow:0 18px 40px -22px rgba(0,0,0,.8);color:var(--tx)}
button{font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer;text-align:left;-webkit-tap-highlight-color:transparent;touch-action:manipulation;user-select:none;-webkit-user-select:none}
button:focus-visible{outline:2px solid var(--bl);outline-offset:2px}
ha-icon{--mdc-icon-size:22px;display:inline-flex;flex:none}
.g{opacity:var(--v,0);transition:opacity .5s ease}
.scene{display:block;width:100%;height:auto}
.head{position:absolute;left:18px;right:18px;top:11px;display:flex;justify-content:space-between;align-items:flex-start;pointer-events:none;text-shadow:0 1px 10px rgba(5,8,16,.9)}
.name{font-size:21px;font-weight:600;letter-spacing:-.01em;line-height:1.2}
.sub{font-size:13px;color:#c3ccdd;margin-top:2px}
.temp{pointer-events:auto;font-size:26px;font-weight:300;line-height:1.1;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.body{padding:12px;display:grid;gap:8px}
.ctl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.b{position:relative;overflow:hidden;min-height:56px;border-radius:16px;background:var(--sf);display:flex;align-items:center;gap:11px;padding:9px 12px;transition:background .25s,box-shadow .25s,transform .12s;--c:var(--am)}
.b:active{transform:scale(.97)}
.b>.fill{position:absolute;inset:0;width:var(--w,100%);background:linear-gradient(90deg,color-mix(in srgb,var(--c) 20%,transparent),color-mix(in srgb,var(--c) 34%,transparent));opacity:0;transition:opacity .25s,width .4s}
.b.on>.fill{opacity:1}
.b.on{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--c) 45%,transparent)}
.b ha-icon{position:relative;color:#8d9ab2;transition:color .25s}
.b.on ha-icon{color:var(--c);filter:drop-shadow(0 0 7px color-mix(in srgb,var(--c) 70%,transparent))}
.b .t{position:relative;min-width:0;flex:1}
.b .n{font-size:14px;font-weight:500;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.b .s{font-size:12px;color:var(--mu);line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.b.on .s{color:#e6e0d6}
.b.armed{--c:var(--al);box-shadow:inset 0 0 0 1.5px var(--al)}
.b.off{opacity:.5}
.ctl>.b:last-child:nth-child(odd){grid-column:span 2}
.chips{display:flex;flex-wrap:wrap;gap:6px}
.c{display:inline-flex;align-items:center;gap:6px;min-height:34px;border-radius:17px;padding:4px 12px 4px 9px;background:var(--sf);font-size:12.5px;color:var(--mu)}
.c b{font-weight:500;color:var(--tx);font-variant-numeric:tabular-nums}
.c ha-icon{--mdc-icon-size:16px;color:#8d9ab2}
.c.hot{background:color-mix(in srgb,var(--al) 24%,transparent);box-shadow:inset 0 0 0 1px var(--al)}.c.hot ha-icon{color:var(--al)}
.c.act{background:color-mix(in srgb,var(--bl) 20%,transparent)}.c.act ha-icon{color:var(--bl)}
.c.good ha-icon{color:var(--ok)}
@keyframes sp{to{transform:rotate(360deg)}}@keyframes sway{0%,100%{transform:rotate(-24deg)}50%{transform:rotate(24deg)}}
@keyframes ht{0%,100%{opacity:.22}50%{opacity:.5}}@keyframes wv{to{transform:translateX(24px)}}@keyframes tw{0%,100%{opacity:.35}50%{opacity:1}}@keyframes st{0%{transform:translateY(6px);opacity:0}35%{opacity:.5}100%{transform:translateY(-26px);opacity:0}}
@keyframes fanx{0%{transform:scaleX(1)}25%{transform:scaleX(.12)}50%{transform:scaleX(-1)}75%{transform:scaleX(-.12)}100%{transform:scaleX(1)}}
`;
const TITLE = { on: { motion: "Detected", occupancy: "Occupied", opening: "Open", door: "Open", moisture: "Wet", smoke: "Smoke!", carbon_monoxide: "Alert!", problem: "Replace", connectivity: "Online" }, off: { motion: "Clear", occupancy: "Clear", opening: "Closed", door: "Closed", moisture: "Dry", smoke: "Clear", carbon_monoxide: "Clear", problem: "OK", connectivity: "Offline" } };
const ICO = { motion: "mdi:motion-sensor", occupancy: "mdi:motion-sensor", opening: "mdi:door", moisture: "mdi:water", smoke: "mdi:smoke-detector-variant", carbon_monoxide: "mdi:molecule-co", problem: "mdi:air-filter", connectivity: "mdi:lan-connect", temperature: "mdi:thermometer", humidity: "mdi:water-percent", power: "mdi:flash", voltage: "mdi:sine-wave", weight: "mdi:scale-bathroom", duration: "mdi:timer-outline", timestamp: "mdi:clock-outline", energy: "mdi:lightning-bolt" };
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
class Base extends HTMLElement {
  setConfig(c) { this._c = this.read(c); this.attachShadow && !this.shadowRoot && this.attachShadow({ mode: "open" }); this._built = false; if (this._h) this._go(); }
  set hass(h) { this._set(h); }
  _set(h) { const o = this._h; this._h = h; if (!this._c) return; const l = this._c.appearance; this.toggleAttribute("lt", l === "light" || l !== "dark" && !!h.themes && h.themes.darkMode === false); if (this._built && o && this._ids && !this._ids.some(i => o.states[i] !== h.states[i])) return; this._go(); }
  _go() { if (!this._built) { this._ids = [...new Set(JSON.stringify(this._c).match(/[a-z_]+\.[a-z0-9_]+/g) || [])]; this.shadowRoot.innerHTML = `<style>${tint(css + (this.css ? this.css() : ""))}${LC}</style><ha-card>${tint(this.html())}</ha-card>`; this._wire(); this._built = true; } this.upd(); }
  read(c) { return c; }
  connectedCallback() { requestAnimationFrame(() => this._built && this.upd()); this._iv = setInterval(() => this._built && this.tick && this.tick(), 5000); }
  disconnectedCallback() { clearInterval(this._iv); }
  getCardSize() { return 6; }
  getGridOptions() { return { columns: 12, rows: "auto", min_columns: 6 }; }
  $(q) { return this.shadowRoot.querySelector(q); }
  $$(q) { return [...this.shadowRoot.querySelectorAll(q)]; }
  st(id) { return this._h.states[id]; }
  s(id) { const o = this.st(id); if (!o) return "unavailable"; const p = PEND[id]; return p && Date.now() - p.ts < MEM ? p.want : o.state; }
  txt(id) {
    const o = this.st(id); if (!o) return "Not found"; if (BAD.includes(o.state)) return o.state === "unknown" ? "None" : "Offline";
    const dc = o.attributes.device_class, d = id.split(".")[0];
    if (d === "binary_sensor") return (TITLE[o.state] || {})[dc] || (o.state === "on" ? "On" : "Off");
    if (d === "event" || dc === "timestamp") { const t = new Date(o.state); if (isNaN(t)) return "None"; const m = Math.round((Date.now() - t) / 6e4), a = Math.abs(m), r = a < 60 ? a + " min" : a < 1440 ? Math.round(a / 60) + " hr" : Math.round(a / 1440) + " days"; const w = m >= 0 ? r + " ago" : "in " + r; return d === "event" && o.attributes.event_type ? o.attributes.event_type.replace(/_/g, " ").replace(/^./, x => x.toUpperCase()) + ", " + w : w; }
    const n = Number(o.state), u = o.attributes.unit_of_measurement;
    if (o.state !== "" && !isNaN(n)) {
      if (u === "h") return `${Math.floor(n)}h ${Math.round((n % 1) * 60)}m`;
      if (dc === "temperature") return `${Math.round(n)}°`;
      return (Math.abs(n) >= 100 || Number.isInteger(n) ? Math.round(n).toLocaleString() : n.toFixed(1)) + (u === "%" ? "%" : u ? " " + u : "");
    }
    if (["power_off", "PowerOff"].includes(o.state)) return "Off";
    return o.state.trim().replace(/_/g, " ").replace(/^./, x => x.toUpperCase());
  }
  more(id) { this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: id } })); }
  call(d, s, data) { this._h.callService(d, s, data); }
  _wire() {
    this.$$("[data-e]").forEach(el => {
      let t, held; const id = el.dataset.e, stop = () => clearTimeout(t);
      el.addEventListener("pointerdown", () => { held = false; t = setTimeout(() => { held = true; navigator.vibrate && navigator.vibrate(15); this.more(id); }, HOLD); });
      ["pointerup", "pointerleave", "pointercancel"].forEach(x => el.addEventListener(x, stop)); el.addEventListener("contextmenu", e => e.preventDefault());
      el.addEventListener("click", () => { stop(); if (held) { held = false; return; } this.tap(id, el); });
    });
  }
  arm(el, go) { if (el._arm) { clearTimeout(el._arm); el._arm = 0; el.classList.remove("armed"); go(); this.upd(); return; } el.classList.add("armed"); el._arm = setTimeout(() => { el._arm = 0; el.classList.remove("armed"); this.upd(); }, ARM); this.upd(); }
  tap(id, el) {
    if (!("a" in el.dataset)) return this.more(id);
    const d = id.split(".")[0], s = this.s(id);
    if (BAD.includes(s) && d !== "button" && d !== "scene") return this.more(id);
    if (d === "button") return this.arm(el, () => { this.call("button", "press", { entity_id: id }); el._sent = Date.now(); });
    if (d === "scene") return this.arm(el, () => { this.call("scene", "turn_on", { entity_id: id }); });
    if (d === "lock") return s === "unlocked" ? this.call("lock", "lock", { entity_id: id }) : this.more(id);
    if (["light", "switch", "fan"].includes(d)) {
      const want = s === "on" ? "off" : "on"; PEND[id] = { want, ts: Date.now() };
      const pct = Number(el.dataset.pct); if (d === "fan" && want === "on" && pct) this.call("fan", "set_percentage", { entity_id: id, percentage: pct }); else this.call(d, "turn_" + want, { entity_id: id });
      setTimeout(() => this.upd(), MEM + 100); return this.upd();
    }
    this.more(id);
  }
  btn(c) { const i = typeof c === "string" ? { entity: c } : c; return `<button class="b" data-e="${esc(i.entity)}" data-a data-n="${esc(i.name || "")}" ${i.on_percentage ? `data-pct="${i.on_percentage}"` : ""} ${i.color ? `style="--c:${esc(i.color)}"` : ""}><span class="fill"></span><ha-icon icon="${esc(i.icon || "mdi:lightbulb")}"></ha-icon><span class="t"><div class="n">${esc(i.name || i.entity)}</div><div class="s"></div></span></button>`; }
  chip(c) { const i = typeof c === "string" ? { entity: c } : c; return `<button class="c" data-e="${esc(i.entity)}" data-chip>${i.icon ? `<ha-icon icon="${esc(i.icon)}"></ha-icon>` : `<ha-icon data-ai></ha-icon>`}<span>${esc(i.name || "")}</span><b></b></button>`; }
  updB(el) {
    const id = el.dataset.e, o = this.st(id), s = this.s(id), d = id.split(".")[0], on = ["on", "unlocked"].includes(s) && d !== "button"; el.classList.toggle("on", on); el.classList.toggle("off", !o || s === "unavailable");
    const a = (o && o.attributes) || {}; let t = !o ? "Not found" : s === "unavailable" ? "Offline" : on ? "On" : "Off", w = "100%";
    if (d === "light" && on && a.brightness) { const p = Math.max(1, Math.round(a.brightness / 2.55)); t = p + "%"; w = Math.max(24, p) + "%"; }
    if (d === "fan" && on) { t = a.percentage ? a.percentage + "%" : "On"; if (a.percentage) w = Math.max(24, a.percentage) + "%"; }
    if (d === "button") t = el._arm ? "Tap again to press" : el._sent && Date.now() - el._sent < 4000 ? "Sent" : "Tap twice"; if (d === "scene") t = el._arm ? "Tap again" : "Tap twice";
    el.style.setProperty("--w", w); el.querySelector(".s").textContent = t; ["light", "switch", "fan"].includes(d) && el.setAttribute("aria-pressed", on);
  }
  updC(el) {
    const id = el.dataset.e, o = this.st(id), dc = o && o.attributes.device_class, on = o && o.state === "on"; el.querySelector("b").textContent = this.txt(id);
    const i = el.querySelector("[data-ai]"); if (i) { const v = dc === "opening" ? (on ? "mdi:door-open" : "mdi:door-closed") : ICO[dc] || "mdi:information-outline"; i.getAttribute("icon") !== v && i.setAttribute("icon", v); }
    el.classList.toggle("hot", !!on && ["moisture", "smoke", "carbon_monoxide", "problem", "opening"].includes(dc) || dc === "connectivity" && !on); el.classList.toggle("act", !!on && ["motion", "occupancy"].includes(dc)); el.classList.toggle("good", dc === "connectivity" && !!on);
  }
  upd() { this.$$(".b").forEach(e => this.updB(e)); this.$$("[data-chip]").forEach(e => this.updC(e)); }
}

/* Laundry room picture */
const defs = `<defs>
<linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe0a6" stop-opacity=".62"/><stop offset="1" stop-color="#ffb55c" stop-opacity="0"/></linearGradient>
<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2338"/><stop offset="1" stop-color="#232e48"/></linearGradient>
<linearGradient id="tile" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b332f"/><stop offset="1" stop-color="#1e1b22"/></linearGradient>
<linearGradient id="mtl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a95a6"/><stop offset=".3" stop-color="#d5dbe3"/><stop offset="1" stop-color="#7d8898"/></linearGradient>
</defs>`;
const room = (f) => `<rect width="400" height="190" fill="url(#wall)"/><rect y="150" width="400" height="40" fill="url(#${f})"/><rect y="148" width="400" height="3" fill="#111828"/>`;
const wash = (b) => `<rect class="g" data-b="${b}" data-k=".34" width="400" height="190" fill="#ffb860" style="mix-blend-mode:soft-light"/>`;
const mach = (x, id, wet) => `<g transform="translate(${x},104)" data-m="${id}" class="mc"><rect x="-41" y="-50" width="82" height="96" rx="6" fill="url(#mtl)"/><rect x="-36" y="-45" width="72" height="16" rx="3" fill="#11182a"/><circle cx="0" cy="-37" r="5" fill="#cfd6df"/><rect class="led" x="15" y="-41" width="16" height="8" rx="2"/><circle class="ring" cx="0" cy="9" r="30"/><circle cx="0" cy="9" r="26" fill="#0a101c"/><g transform="translate(0,9)"><g class="drum"><circle r="21" fill="none" stroke="#56647c" stroke-width="2.5" stroke-dasharray="2 6"/><path d="M0 -23V-15M20 11L13 7M-20 11L-13 7" stroke="#8d9ab2" stroke-width="4" stroke-linecap="round"/></g><g class="load"><path d="M-17 9Q-12 -3 -3 3Q3 8 -2 16Q-10 22 -17 9Z" fill="${wet ? "#7f8fd8" : "#62b0c4"}"/><path d="M-2 14Q3 2 11 6Q19 10 12 18Q3 23 -2 14Z" fill="#ece5d8"/></g>${wet ? `<clipPath id="wc"><circle r="24"/></clipPath><g clip-path="url(#wc)" class="water"><path d="M-72 4Q-66 -1 -60 4T-48 4T-36 4T-24 4T-12 4T0 4T12 4T24 4T36 4T48 4V30H-72Z" fill="#46aee8" opacity=".6"/></g>` : `<circle class="heat" r="25" fill="#ff8a3c"/>`}</g><path d="M-18 1A20 20 0 0 1 -5 -11" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".4"/></g>`;
const laundry = (w, d) => room("tile") + `<path d="M24 52H110" stroke="#4f5d7c" stroke-width="5"/><rect x="34" y="32" width="14" height="20" rx="2" fill="#4c7fa8"/><rect x="52" y="37" width="16" height="15" rx="2" fill="#c08a5e"/><rect x="73" y="30" width="12" height="22" rx="2" fill="#a9b5c8"/><path d="M40 118H98L92 158H46Z" fill="#8b6a4a"/><path d="M40 118Q52 102 69 110T98 118Z" fill="#dfe5ee"/>` + (w && d ? mach(190, "washer", 1) + mach(300, "dryer", 0) : w ? mach(245, "washer", 1) : mach(245, "dryer", 0)) + `<rect x="222" y="2" width="46" height="5" rx="2" fill="#6b7893"/><g class="g" data-b="light"><rect x="222" y="2" width="46" height="5" rx="2" fill="#fff1d0"/><path d="M224 7L120 190H370L266 7Z" fill="url(#cone)"/></g>` + wash("light");

/* Light colors: in light mode the card gets the "lt" attribute and every dark color is swapped */
const LK = new Set("1a2338 232e48 121929 3b332f 1e1b22 111828 ffe0a6 ffb55c dfe5ee 4f5d7c fff1d0 ffb95e 56d6c9 6fdc9a ff7a6b 7fb2ff ff9a4a a3aec2 8d9ab2 eef1f8 c3ccdd e6e0d6".split(" "));
const tint = s => s.replace(/#([0-9a-f]{6})(?![0-9a-z])/gi, (a, h) => LK.has(h.toLowerCase()) ? `var(--x${h.toLowerCase()},${a})` : a);
const LC = `
:host([lt]){--ln:rgba(40,62,110,.14);--sf:rgba(52,82,146,.075);--x1a2338:#d3dcec;--x232e48:#e8eef7;--x121929:#cdd7e9;--x3b332f:#d3c0aa;--x1e1b22:#b09a82;--x111828:#b7c2d6;--xffe0a6:#ffc95c;--xffb55c:#ffac2e;--xdfe5ee:#b9c4d6;--x4f5d7c:#8b99b3;--xfff1d0:#ffce6b;--xffb95e:#a86000;--x56d6c9:#0c8176;--x6fdc9a:#1b7f47;--xff7a6b:#c53527;--x7fb2ff:#2560c4;--xff9a4a:#b9500c;--xa3aec2:#536079;--x8d9ab2:#5f6d87;--xeef1f8:#161d2e;--xc3ccdd:#465270;--xe6e0d6:#4a5570;}
:host([lt]) ha-card{background:linear-gradient(180deg,#fff,#f8fafd);box-shadow:0 16px 34px -22px rgba(38,58,104,.5)}
:host([lt]) .head{text-shadow:0 1px 8px rgba(255,255,255,.75)}
:host([lt]) .b.on ha-icon{filter:none}
:host([lt]) .m .bar,:host([lt]) .k .bar{background:rgba(52,82,146,.16)}
:host([lt]) .b>.fill{filter:saturate(1.7) brightness(1.3)}
:host([lt]) .b:not([style*="--c"]):not(.armed)>.fill{filter:none;background:linear-gradient(90deg,rgba(255,180,40,.26),rgba(255,176,32,.5))}
`;

/* Washer and dryer card */
const ENDED = ["end", "ended", "done", "finished", "finish", "complete", "completed", "cycle_complete"], IDLE = ["power_off", "poweroff", "off", "initial", "reserved", "idle", "ready", "standby", "stopped", "stop", "none", "not_running"];
class Laundry extends Base {
  static getStubConfig(h, ids) { const f = k => (ids || Object.keys(h.states)).find(e => e.startsWith("sensor.") && e.includes(k) && /status|state/.test(e)); return { type: "custom:nocturne-laundry-card", washer: f("washer") || "sensor.washer_status", dryer: f("dryer") || "sensor.dryer_status" }; }
  static getConfigForm() {
    const sen = { entity: { filter: [{ domain: ["sensor", "binary_sensor", "switch"] }] } }, tm = { entity: { filter: [{ domain: "sensor" }] } }, L = { name: "Name", washer: "Washer status", washer_remaining: "Washer time left or finish time", washer_total: "Washer cycle length (minutes)", dryer: "Dryer status", dryer_remaining: "Dryer time left or finish time", dryer_total: "Dryer cycle length (minutes)", light: "Room light", temperature: "Room temperature", sensors: "Extra readings", appearance: "Light or dark" };
    return { schema: [{ name: "name", selector: { text: {} } }, { name: "washer", selector: sen }, { name: "washer_remaining", selector: tm }, { name: "washer_total", selector: tm }, { name: "dryer", selector: sen }, { name: "dryer_remaining", selector: tm }, { name: "dryer_total", selector: tm }, { name: "light", selector: { entity: { filter: [{ domain: ["light", "switch"] }] } } }, { name: "temperature", selector: { entity: { filter: [{ domain: "sensor", device_class: "temperature" }] } } }, { name: "sensors", selector: { entity: { multiple: true } } }, LOOK], computeLabel: x => L[x.name] || x.name };
  }
  read(c) {
    const m = ["washer", "dryer"].filter(k => c[k]).map(k => ({ kind: k, name: c[k + "_name"] || k[0].toUpperCase() + k.slice(1), status: c[k], remaining: c[k + "_remaining"], total: c[k + "_total"] })); if (!m.length) throw new Error("Choose a washer or a dryer status sensor");
    return { ...c, name: c.name == null ? "Laundry" : c.name, machines: m, controls: c.light ? [{ entity: c.light, name: c.light_name || "Laundry light", icon: "mdi:ceiling-light" }] : [], sensors: (c.sensors || []).map(x => typeof x === "string" ? { entity: x } : x), bind: { light: c.light } };
  }
  getCardSize() { return 7; }
  css() { return `.mc .ring{fill:none;stroke:var(--mc,transparent);stroke-width:4}.mc .led{fill:var(--mc,#22304a)}.mc .drum,.mc .load{transform-origin:0 0}.mc .load,.mc .water,.mc .heat{opacity:0}
.mc.run,.mc.dry,.mc.hold,.mc.done{--mc:#4fd8f0}.mc.dry{--mc:#ff9a4a}.mc.hold{--mc:#ffd35c}.mc.done{--mc:#6fdc9a}.mc.err{--mc:#ff5f52}.mc.run .load,.mc.dry .load,.mc.spin .load,.mc.hold .load,.mc.done .load{opacity:1}.mc.spin{--mc:#4fd8f0}
.mc.run .load{animation:sway 2.6s ease-in-out infinite}.mc.run .water{opacity:1}.mc.run .water path{animation:wv 1.7s linear infinite}.mc.run .drum{animation:sway 5s ease-in-out infinite}.mc.spin .drum,.mc.spin .load{animation:sp .6s linear infinite}.mc.dry .drum{animation:sp 3.2s linear infinite}.mc.dry .load{animation:sp 2.4s linear infinite}.mc.dry .heat{opacity:.4;animation:ht 2.8s ease-in-out infinite}
.mb{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}.m{border-radius:16px;background:var(--sf);padding:10px 12px;width:100%}.m .r{display:flex;flex-wrap:wrap;justify-content:space-between;gap:0 8px;font-size:14px;font-weight:500}.m .r span:last-child{color:var(--mu);font-weight:400;font-size:13px}.m .v{white-space:nowrap}.m .bar{height:6px;border-radius:3px;background:rgba(190,208,255,.13);margin-top:9px;overflow:hidden}.m .bar i{display:block;height:100%;width:0;border-radius:3px;background:var(--mc,#4fd8f0);transition:width 1s linear}`; }
  html() {
    const c = this._c, m = c.machines, has = k => m.some(x => x.kind === k); return `<div style="position:relative"><svg class="scene" viewBox="0 -58 400 248" aria-hidden="true">${defs}<rect y="-58" width="400" height="59" fill="#121929"/>${laundry(has("washer"), has("dryer"))}</svg>
<div class="head"><div><div class="name">${esc(c.name)}</div><div class="sub"></div></div>${c.temperature ? `<button class="temp" data-e="${esc(c.temperature)}"></button>` : ""}</div></div>
<div class="body"><div class="mb">${m.map((x, i) => `<button class="m" data-e="${esc(x.status)}" data-i="${i}"><div class="r"><span>${esc(x.name)}</span><span class="v"></span></div><div class="bar"><i></i></div></button>`).join("")}</div>${c.controls.length ? `<div class="ctl">${c.controls.map(x => this.btn(x)).join("")}</div>` : ""}${c.sensors.length ? `<div class="chips">${c.sensors.map(x => this.chip({ ...x, name: x.name || (this.st(x.entity) || { attributes: {} }).attributes.friendly_name || x.entity })).join("")}</div>` : ""}</div>`;
  }
  tick() { this.upd(); }
  /* Minutes left. The sensor can be a finish time, or a number in seconds, minutes or hours. */
  mins(id) { const o = id && this.st(id); if (!o || BAD.includes(o.state) || o.state === "") return null; const n = Number(o.state), u = o.attributes.unit_of_measurement; if (!isNaN(n)) return Math.round(u === "s" ? n / 60 : u === "h" ? n * 60 : n); const t = /^(\d+):(\d\d)(?::\d\d)?$/.exec(o.state); if (t) return t[1] * 60 + Number(t[2]); const d = new Date(o.state); return isNaN(d) ? null : Math.max(0, Math.round((d - Date.now()) / 6e4)); }
  upd() {
    super.upd(); const c = this._c, L = c.light, lit = L && this.s(L) === "on", o = L && this.st(L), br = o && o.attributes.brightness;
    this.$$("[data-b]").forEach(e => e.style.setProperty("--v", (lit ? br ? .4 + .6 * br / 255 : 1 : 0) * Number(e.dataset.k || 1)));
    const t = this.$(".temp"); if (t) t.textContent = this.txt(c.temperature); const busy = [];
    c.machines.forEach((k, i) => {
      const raw = this.s(k.status), s = String(raw).trim().toLowerCase().replace(/[\s-]+/g, "_"), dry = k.kind === "dryer", cl = BAD.includes(s) || IDLE.includes(s) ? "" : ENDED.includes(s) ? "done" : s.includes("error") ? "err" : s.includes("pause") || s === "rinse_hold" ? "hold" : ["spinning", "spin", "drying", "cooling"].includes(s) ? "spin" : dry ? "dry" : "run";
      const col = { run: "#4fd8f0", spin: "#4fd8f0", dry: "#ff9a4a", done: "#6fdc9a", hold: "#ffd35c", err: "#ff5f52" }[cl], e = this.$(`.m[data-i="${i}"]`); this.$(`[data-m="${k.kind}"]`).setAttribute("class", "mc " + cl); e.style.setProperty("--mc", col || "transparent");
      const nm = { running: dry ? "Drying" : "Washing", run: dry ? "Drying" : "Washing", on: dry ? "Drying" : "Washing", detecting: "Sensing", end: "Done", pause: "Paused", initial: "Ready", power_off: "Off", poweroff: "Off" }[s] || (!this.st(k.status) ? "Not found" : BAD.includes(s) ? "Offline" : s.replace(/_/g, " ").replace(/^./, q => q.toUpperCase()));
      const act = ["run", "dry", "spin", "hold"].includes(cl), left = act ? this.mins(k.remaining) : null, tot = this.mins(k.total); if (cl) busy.push(k.name + ({ done: " done", err: " error", hold: " paused" }[cl] || " running"));
      e.querySelector(".v").textContent = left != null ? `${nm}, ${left} min` : nm; e.querySelector("i").style.width = cl === "done" ? "100%" : left != null && tot ? Math.min(100, Math.max(3, 100 - left / tot * 100)) + "%" : "0";
    });
    this.$(".sub").textContent = busy.join(", ") || "Nothing running";
  }
}

if (!customElements.get("nocturne-laundry-card")) {
  customElements.define("nocturne-laundry-card", Laundry); (window.customCards = window.customCards || []).push({ type: "nocturne-laundry-card", name: "Nocturne Washer and Dryer", description: "An animated washer and dryer", preview: true, documentationURL: "https://github.com/chrisdfw/nocturne-laundry-card" });
}
console.info("%c NOCTURNE-LAUNDRY-CARD " + VERSION, "color:#ffb95e");
})();
