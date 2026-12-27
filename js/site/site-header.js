// 모든 페이지가 함께 쓰는 메뉴바. 메뉴를 바꿀 때는 이 파일만 고치면 된다. 모양은 css/top-menu.css.
(function () {
  const TALK_URL = 'https://talk.naver.com/ct/w8f2mbx?frm=pblog#nafullscreen';
  const NEW_TAB = 'target="_blank" rel="noopener noreferrer"';
  const NAV_ITEMS = [
    { id: 'home', label: 'HOME', href: './index.html' },
    { id: 'cases', label: '포트폴리오', href: './cases.html' },
    {
      id: 'services', label: '청소 서비스', href: './services.html',
      children: [
        ['입주청소', './service-move-in.html'], ['이사청소', './service-move-out.html'],
        ['거주청소', './service-living.html'], ['살균·케어', './service-care.html'],
      ],
    },
    { id: 'notice', label: '공지사항', href: './notice.html' },
    { id: 'estimate', label: '견적문의', href: './estimate.html' },
  ];
  const svg = (body) => `<svg viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
  const ICONS = {
    menu: svg('<path d="M3.5 6.5h17M3.5 12h17M3.5 17.5h17"/>'),
    instagram: svg('<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><circle cx="16.8" cy="7.2" r=".6"/>'),
    talk: svg('<path class="fill" d="M12 3a9 9 0 0 0-7.9 13.3L3 21l4.700-1.100A9 9 0 1 0 12 3Z"/><path class="dots" d="M8 12h.01M12 12h.01M16 12h.01"/>'),
    phone: svg('<path class="fill" d="M8.300 3.500 10.200 8 8 9.900a12.500 12.500 0 0 0 6.100 6.100L16 13.800l4.500 1.900v3.300a1.700 1.700 0 0 1-1.900 1.600A16.300 16.300 0 0 1 3.400 5.400 1.700 1.700 0 0 1 5 3.500Z"/>'),
  };

  document.querySelectorAll('[data-site-header]').forEach((header) => {
    const active = header.dataset.currentPage;
    const links = NAV_ITEMS.map((item) => {
      const link = `<a href="${item.href}"${item.id === active ? ' aria-current="page"' : ''}>${item.label}</a>`;
      if (!item.children) return link;
      const sub = item.children.map(([label, href]) => `<a href="${href}">${label}</a>`).join('');
      return `<div class="top-group">${link}<div class="top-sub">${sub}</div></div>`;
    }).join('');
    header.innerHTML = `
      <a class="top-logo" href="./index.html"><img src="./logo-mark.png" alt=""><span><strong>두껍아 두껍아</strong>입주청소 전문업체</span></a>
      <nav id="top-menu" aria-label="주요 메뉴">${links}</nav>
      <div class="top-social">
        <a href="https://www.instagram.com/real_hoo_ki/" ${NEW_TAB} aria-label="인스타그램">${ICONS.instagram}</a>
        <a href="https://blog.naver.com/rofnine" ${NEW_TAB} aria-label="네이버 블로그"><b>B</b></a>
        <a href="${TALK_URL}" ${NEW_TAB} aria-label="네이버 톡톡">${ICONS.talk}</a>
        <a href="tel:010-8246-1832" aria-label="전화">${ICONS.phone}</a>
      </div>
      <button class="top-button" type="button" aria-label="메뉴 열기" aria-expanded="false" aria-controls="top-menu">${ICONS.menu}<span>메뉴</span></button>`;

    const button = header.querySelector('.top-button');
    const setOpen = (open) => {
      header.classList.toggle('is-open', open);
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    };
    const onScroll = () => header.classList.toggle('is-solid', window.scrollY > 30);
    button.addEventListener('click', () => setOpen(!header.classList.contains('is-open')));
    document.addEventListener('click', (event) => { if (!header.contains(event.target)) setOpen(false); });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setOpen(false); });
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  });
}());
