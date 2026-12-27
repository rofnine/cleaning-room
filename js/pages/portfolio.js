// 포트폴리오: 청소 종류별로 사진을 골라 보여준다.
(function () {
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const tiles = [...document.querySelectorAll('[data-type]')];
  buttons.forEach((button) => button.addEventListener('click', () => {
    const type = button.dataset.filter;
    buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    tiles.forEach((tile) => { tile.hidden = type !== 'all' && !tile.dataset.type.split(' ').includes(type); });
  }));
}());
