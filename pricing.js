(() => {
  const button = document.getElementById('pricingPay');
  const status = document.getElementById('pricingStatus');
  const visit = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))))
    .replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');

  function send(action) {
    return fetch('/api/payments?action=' + action, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({visit}),
      keepalive: action === 'view'
    });
  }

  send('view').catch(() => {});

  button.addEventListener('click', async () => {
    button.disabled = true;
    status.hidden = true;
    try {
      const response = await send('start');
      if (!response.ok) throw new Error('Checkout unavailable');
      const {telegramUrl} = await response.json();
      const app = window.Telegram?.WebApp;
      if (app?.platform && app.platform !== 'unknown') app.openTelegramLink(telegramUrl);
      else window.location.assign(telegramUrl);
    } catch {
      status.textContent = 'Не удалось открыть Telegram. Нажми кнопку ещё раз.';
      status.hidden = false;
    } finally {
      button.disabled = false;
    }
  });
})();
