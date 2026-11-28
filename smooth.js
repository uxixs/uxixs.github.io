// =============================================================
//  부드러운 스크롤
//  SmoothScroll.to(요소, 위치): 코드에서 하는 이동(맨 위로, 목차 클릭 등)을 직접 애니메이션.
//     브라우저의 behavior:"smooth" 는 다른 영역(목차)이 동시에 부드럽게 스크롤되면
//     서로 끊기는 문제가 있어서, 위치를 프레임마다 직접 바꿉니다.
//  마우스 휠·터치패드·키보드 스크롤은 브라우저 기본 동작 그대로 둡니다.
//  "동작 줄이기" 설정을 켠 사용자에게는 애니메이션 없이 바로 이동합니다.
// =============================================================
(function () {
  const reduce = window.matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  const root = document.scrollingElement || document.documentElement;
  const state = new WeakMap(); // 요소 → 진행 중인 애니메이션

  const isRoot = (el) => el === root || el === window || el === document.documentElement || el === document.body;
  const norm = (el) => (isRoot(el) ? root : el);
  const getY = (el) => (el === root ? window.scrollY : el.scrollTop);
  const setY = (el, y) => { if (el === root) window.scrollTo(0, y); else el.scrollTop = y; };
  const maxY = (el) => (el === root
    ? Math.max(0, root.scrollHeight - window.innerHeight)
    : Math.max(0, el.scrollHeight - el.clientHeight));
  const S = (el) => { let s = state.get(el); if (!s) { s = { mode: null }; state.set(el, s); } return s; };

  function frame(el, s, run) {
    s.raf = requestAnimationFrame((t) => run(el, s, t));
    // 화면 갱신이 멈춘 환경(백그라운드 등)에서 막히지 않도록: 프레임이 안 오면 바로 도착
    clearTimeout(s.watch);
    s.watch = setTimeout(() => {
      if (s.mode && performance.now() - s.last > 150) { setY(el, s.target); stop(s); }
    }, 200);
  }
  function stop(s) {
    s.mode = null; cancelAnimationFrame(s.raf); clearTimeout(s.watch);
    if (s.counted) { s.counted = false; settle(); }
  }

  // 코드에서 하는 이동이 진행 중인지 (그동안 PDF 쪽 그리기 같은 무거운 일을 미룸)
  let active = 0;
  const idle = new Set();
  function settle() {
    active = Math.max(0, active - 1);
    if (active) return;
    const cbs = [...idle]; idle.clear();
    cbs.forEach((f) => { try { f(); } catch (e) {} });
  }
  const busy = () => active > 0;
  const onIdle = (f) => { if (!active) f(); else idle.add(f); };

  const finePointer = !!(window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches);
  const nativeSmooth = "scrollBehavior" in document.documentElement.style;

  // ---- 1) 코드에서 하는 이동: 시간 기반 ease-out ----
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  function tween(el, s, now) {
    if (s.mode !== "tween") return;
    if (Math.abs(getY(el) - s.pos) > 3) { stop(s); return; } // 사용자가 다른 방식으로 스크롤함
    s.last = now;
    const t = Math.min(1, (now - s.t0) / s.dur);
    s.pos = s.from + (s.target - s.from) * easeOut(t);
    setY(el, s.pos);
    s.pos = getY(el);
    if (t < 1) frame(el, s, tween); else stop(s);
  }
  function to(el, y, opts = {}) {
    el = norm(el);
    const s = S(el);
    stop(s);
    const target = Math.max(0, Math.min(maxY(el), y));
    if (reduce.matches || opts.instant) { setY(el, target); return; }
    const from = getY(el);
    const dist = Math.abs(target - from);
    if (dist < 1) return;

    // 휴대폰·태블릿: 페이지 전체 스크롤은 브라우저 기본 부드러운 스크롤에 맡김.
    // (화면 합성 단계에서 돌아가서 끊기지 않음. 터치 기기에선 목차가 접힌 메뉴라 동시 스크롤 충돌도 없음)
    if (el === root && !finePointer && nativeSmooth) {
      active++;
      let done = false;
      const finish = () => { if (done) return; done = true; window.removeEventListener("scrollend", finish); settle(); };
      window.addEventListener("scrollend", finish);
      setTimeout(finish, 1600); // scrollend 를 지원하지 않는 브라우저용
      window.scrollTo({ top: target, behavior: "smooth" });
      return;
    }

    s.from = s.pos = from;
    s.target = target;
    s.dur = opts.duration || Math.min(900, 280 + Math.sqrt(dist) * 5);
    s.t0 = s.last = performance.now();
    s.mode = "tween";
    s.counted = el === root; // 페이지 전체 이동만 "바쁨"으로 침 (목차 창 스크롤은 제외)
    if (s.counted) active++;
    frame(el, s, tween);
  }
  window.SmoothScroll = { to, busy, onIdle };
})();
