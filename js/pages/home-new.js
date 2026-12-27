// 첫 화면 전용. 파일을 더블클릭해서 열어도 작동하도록 일반 스크립트로 둔다.
(function () {
  // 포트폴리오: 3초마다 한 칸씩 넘어가고, 만지거나 가리키는 동안에는 멈춘다.
  const track = document.querySelector('[data-track]');
  let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!paused) {
    ['pointerenter', 'pointerdown', 'focusin'].forEach((name) => track.addEventListener(name, () => { paused = true; }));
    ['pointerleave', 'focusout'].forEach((name) => track.addEventListener(name, () => { paused = false; }));
  }
  setInterval(() => {
    if (paused || document.hidden) return;
    const step = track.children[1].offsetLeft - track.children[0].offsetLeft;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    track.scrollTo({ left: atEnd ? 0 : track.scrollLeft + step, behavior: 'smooth' });
  }, 3000);
}());
