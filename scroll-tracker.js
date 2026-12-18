'use strict';
// Direction names refer to browsing direction, not finger direction.
class SprigScrollTracker {
  static MIN_GESTURE_PX = 10;
  constructor({state, persist, root, allowed, clock = () => performance.now()}) {
    this.state = state;
    this.persist = persist;
    this.root = root;
    this.allowed = allowed;
    this.clock = clock;
    this.gesture = null;
    this.authorizedUntil = 0;
    this.suspended = false;
    this.resumeGeneration = 0;
    this.lastSave = 0;
    const data = state();
    for (const key of ['MaxScrollDepth', 'DownScrollCount', 'UpScrollCount']) {
      if (!Number.isFinite(data[key])) data[key] = 0;
    }
  }
  position() {
    const el = this.root();
    const max = Math.max(0, el.scrollHeight - el.clientHeight);
    return {y: Math.max(0, Math.min(max, el.scrollTop)), max};
  }
  eligible() { return !this.suspended && this.allowed(); }
  pause() {
    this.gesture = null;
    this.authorizedUntil = 0;
  }
  // Call before DOM replacement, layout changes, and every app scrollTo.
  suspend() {
    this.suspended = true;
    this.pause();
    return ++this.resumeGeneration;
  }
  resumeAfterLayout() {
    const generation = this.resumeGeneration;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (generation === this.resumeGeneration) this.suspended = false;
    }));
  }
  start(event) {
    this.pause();
    if (!this.eligible() || event.touches.length !== 1) return;
    if (event.target.closest('nav, dialog, .top, .search-actions, button, input, textarea, select, .cart-drawer')) return;
    const touch = event.touches[0];
    const {y, max} = this.position();
    this.gesture = {id: touch.identifier, startY: touch.clientY, lastY: touch.clientY, startScroll: y, max};
  }
  move(event) {
    if (!this.gesture) return;
    if (!this.eligible() || event.touches.length !== 1) { this.pause(); return; }
    const touch = event.touches[0];
    if (touch.identifier !== this.gesture.id) { this.pause(); return; }
    this.gesture.lastY = touch.clientY;
  }
  end(event) {
    const gesture = this.gesture;
    if (!gesture) return;
    const touch = Array.from(event.changedTouches).find(t => t.identifier === gesture.id);
    if (!this.eligible() || event.touches.length || !touch) { this.pause(); return; }
    gesture.lastY = touch.clientY;
    const {y, max} = this.position();
    const fingerDelta = gesture.startY - gesture.lastY;
    const scrollDelta = y - gesture.startScroll;
    if (max === gesture.max && Math.abs(fingerDelta) >= SprigScrollTracker.MIN_GESTURE_PX && Math.abs(scrollDelta) > 0.5 && Math.sign(fingerDelta) === Math.sign(scrollDelta)) {
      this.state()[fingerDelta > 0 ? 'DownScrollCount' : 'UpScrollCount']++;
      this.authorizedUntil = this.clock() + 250;
      this.depth();
      this.flush();
    } else this.authorizedUntil = 0;
    this.gesture = null;
  }
  depth() {
    const {y, max} = this.position();
    if (max <= 0) return;
    const depth = max - y <= 1 ? 100 : Math.min(100, Math.max(0, y / max * 100));
    this.state().MaxScrollDepth = Math.max(this.state().MaxScrollDepth, Number(depth.toFixed(2)));
  }
  scroll() {
    if (!this.eligible()) { this.pause(); return; }
    const {y, max} = this.position();
    if (this.gesture) {
      const g = this.gesture;
      if (max !== g.max) { this.pause(); return; }
      const fingerDelta = g.startY - g.lastY;
      const delta = y - g.startScroll;
      if (Math.abs(fingerDelta) < SprigScrollTracker.MIN_GESTURE_PX || Math.abs(delta) <= 0.5 || Math.sign(delta) !== Math.sign(fingerDelta)) return;
    } else {
      if (this.clock() > this.authorizedUntil) return;
      this.authorizedUntil = this.clock() + 250; // Continuous inertia extends depth sampling, never counts.
    }
    this.depth();
    if (this.clock() - this.lastSave >= 500) this.flush();
  }
  flush() { this.persist(); this.lastSave = this.clock(); }
  finish() {
    if (this.eligible() && this.clock() <= this.authorizedUntil) this.depth();
    this.pause();
    this.flush();
  }
  bind() {
    // The product list currently scrolls in document.scrollingElement.
    // Change root and the scroll target together if a dedicated scroller is introduced.
    document.addEventListener('touchstart', e => this.start(e), {passive:true});
    document.addEventListener('touchmove', e => this.move(e), {passive:true});
    document.addEventListener('touchend', e => this.end(e), {passive:true});
    document.addEventListener('touchcancel', () => this.pause(), {passive:true});
    window.addEventListener('scroll', () => this.scroll(), {passive:true});
    window.addEventListener('resize', () => this.pause(), {passive:true});
    window.addEventListener('pagehide', () => this.flush());
    document.addEventListener('visibilitychange', () => { if (document.hidden) { this.pause(); this.flush(); } });
  }
}
