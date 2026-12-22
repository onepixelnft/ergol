{
const A = window.A;
const { $, $$, icon } = A.ui;

$$('#nav .nl').forEach(a => a.insertAdjacentHTML('afterbegin', icon(a.dataset.ic)));
$('#menu').addEventListener('click', () => document.body.classList.toggle('navopen'));
document.addEventListener('click', e => {
  if (document.body.classList.contains('navopen') && !e.target.closest('#nav') && !e.target.closest('#menu')) document.body.classList.remove('navopen');
});
addEventListener('hashchange', A.render);
A.on(w => {
  if (w === 'reload') A.render();
  else A.drawTop();
});
A.checkBadges();
A.render();
A.Remote.init();

A.online = /^https?:$/.test(location.protocol);
A.installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
A.install = async () => {
  const p = A.installPrompt;
  if (!p) return false;
  A.installPrompt = null;
  $('#install').hidden = true;
  p.prompt();
  const r = await p.userChoice.catch(() => null);
  return !!(r && r.outcome === 'accepted');
};
addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  A.installPrompt = e;
  $('#install').hidden = false;
  if (location.hash === '#reglages') A.render();
});
addEventListener('appinstalled', () => {
  A.installPrompt = null;
  $('#install').hidden = true;
  A.ui.toast('Ergol est installée sur cet appareil', 'ok');
});
$('#install').addEventListener('click', () => { document.body.classList.toggle('navopen', false); A.install(); });
if (A.online && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
}
