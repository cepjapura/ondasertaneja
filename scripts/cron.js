// Rotina da playlist semanal, chamada pelo Cron Job da Hostinger.
// O CRON_SECRET vem do --env-file do servidor e nunca aparece no comando nem no log.
const secret = (process.env.CRON_SECRET || '').trim().replace(/^["']|["']$/g, '');

if (!secret) {
  console.error('CRON_SECRET ausente no ambiente.');
  process.exit(1);
}

fetch('https://www.ondasertaneja.com.br/api/cron/sync-playlist', {
  method: 'POST',
  headers: { Authorization: `Bearer ${secret}` },
})
  .then(async (res) => {
    const body = await res.json().catch(() => ({}));
    console.log(new Date().toISOString(), res.status, body.status || '', body.message || body.error || '');
    process.exit(res.ok ? 0 : 1);
  })
  .catch((err) => {
    console.error('Falha ao chamar a rotina:', err.message);
    process.exit(1);
  });
