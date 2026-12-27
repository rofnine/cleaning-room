// 첫 화면 전용. 파일을 더블클릭해서 열어도 작동하도록 일반 스크립트로 둔다.
(function () {
  // 포트폴리오: 3초마다 한 칸씩 넘어간다. 마우스를 올린 동안과 직접 넘긴 뒤 잠깐은 멈춘다.
  const box = document.querySelector('[data-track-box]');
  const track = box.querySelector('[data-track]');
  const buttons = [...box.querySelectorAll('[data-move]')];
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let hovering = false;
  let restUntil = 0;
  let goal = 0;
  let movedAt = 0;

  const move = (direction) => {
    const step = track.children[1].offsetLeft - track.children[0].offsetLeft;
    const max = track.scrollWidth - track.clientWidth;
    // 빠르게 여러 번 눌러도 누른 만큼 넘어가도록, 움직이는 중이면 도착할 자리부터 센다.
    const from = Date.now() - movedAt < 600 ? goal : track.scrollLeft;
    if (direction > 0) goal = from >= max - 4 ? 0 : Math.min((Math.round(from / step) + 1) * step, max);
    else goal = from <= 4 ? max : Math.max((Math.ceil((from - 4) / step) - 1) * step, 0);
    movedAt = Date.now();
    track.scrollTo({ left: goal, behavior: calm ? 'auto' : 'smooth' });
  };
  const rest = () => { restUntil = Date.now() + 6000; };

  buttons.forEach((button) => button.addEventListener('click', () => { rest(); move(Number(button.dataset.move)); }));
  box.addEventListener('pointerenter', (event) => { hovering = event.pointerType === 'mouse'; });
  box.addEventListener('pointerleave', () => { hovering = false; });
  ['pointerdown', 'touchmove', 'keydown', 'wheel'].forEach((name) => box.addEventListener(name, rest, { passive: true }));

  // 화면이 아주 넓어 사진이 다 보이면 화살표를 숨긴다.
  const fit = () => buttons.forEach((button) => { button.hidden = track.scrollWidth <= track.clientWidth + 4; });
  window.addEventListener('resize', fit);
  fit();

  if (calm) return;
  setInterval(() => {
    if (hovering || document.hidden || Date.now() < restUntil || box.querySelector(':focus-visible')) return;
    move(1);
  }, 3000);
}());
