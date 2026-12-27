// 견적문의: 서버에 저장하지 않고, 적은 내용을 문자나 톡톡으로 보낼 글로 만들어 준다.
(function () {
  const PHONE = '010-8246-1832';
  const form = document.querySelector('[data-estimate]');
  const panel = document.querySelector('[data-send]');
  const message = panel.querySelector('[data-message]');
  const sms = panel.querySelector('[data-sms]');
  const status = panel.querySelector('[data-status]');
  const isPhone = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  const isApple = /iPhone|iPad|iPod/i.test(navigator.userAgent);

  const now = new Date();
  form.elements.date.min = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
  sms.hidden = !isPhone;
  panel.querySelector('[data-guide]').textContent = isPhone
    ? '아래 버튼 중 하나를 누르고, 열린 창에서 보내기까지 눌러주세요.'
    : '아래 버튼을 누르면 내용이 복사되고 톡톡이 열립니다. 대화창에 붙여넣고 보내주세요.';

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const rows = [['이름', 'name'], ['주소', 'address'], ['연락처', 'phone'], ['희망 날짜', 'date'], ['서비스', 'service'],
      ['공급평수', 'size'], ['방/화장실/베란다', 'rooms'], ['주택유형', 'house'], ['요청사항', 'memo']];
    const lines = rows.map(([label, name]) => [label, form.elements[name].value.trim()])
      .filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`);
    message.value = ['[견적문의]', ...lines].join('\n');
    sms.href = `sms:${PHONE}${isApple ? '&' : '?'}body=${encodeURIComponent(message.value)}`;
    status.textContent = '';
    form.hidden = true;
    panel.hidden = false;
    panel.focus({ preventScroll: true });
    panel.scrollIntoView({ block: 'start' });
  });

  panel.querySelector('[data-edit]').addEventListener('click', () => {
    panel.hidden = true;
    form.hidden = false;
    form.elements.name.focus();
  });

  panel.querySelector('[data-talk]').addEventListener('click', () => {
    message.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch { copied = false; }
    status.textContent = copied
      ? '내용을 복사했습니다. 톡톡 대화창에 붙여넣고 보내주세요.'
      : '복사가 안 됐습니다. 위 내용을 직접 선택해 복사해 주세요.';
  });
}());
