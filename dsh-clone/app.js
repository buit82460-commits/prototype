// Static prototype only — no backend, no vendor code copied.
const S = {
  ws: ['default', 'demo'],
  sessions: [{ id: 's1', title: 'New Session', ws: 'default' }],
  plugins: [
    { name: 'chat', on: true }, { name: 'workspace', on: true },
    { name: 'terminal', on: true }, { name: 'plugin-market', on: false },
    { name: 'voice-input (experimental)', on: false },
  ],
  settings: ['general', 'models', 'agent-loop', 'plugins', 'shell', 'subagent', 'web-search', 'session-log', 'account', 'theme'],
};
const $ = (s) => document.querySelector(s);
function renderWs() {
  $('#ws-list').innerHTML = S.ws.map((w) => `<li>${w}</li>`).join('');
}
function renderSessions() {
  $('#session-list').innerHTML = S.sessions.map((s, i) =>
    `<li data-i="${i}" class="${i === 0 ? 'active' : ''}">${s.title}</li>`).join('');
}
function renderPlugins() {
  $('#plugin-rows').innerHTML = S.plugins.map((p) =>
    `<div class="card"><b>${p.name}</b> — ${p.on ? 'on' : 'off'}</div>`).join('');
}
function renderSetTabs() {
  $('#set-tabs').innerHTML = S.settings.map((t) => `<button data-t="${t}">${t}</button>`).join('');
  $('#set-body').innerHTML = `<div class="card">Select a settings tab. Prototype shows structure only (schema-bound forms live in the real app).</div>`;
}
function renderTraj() {
  $('#traj-rows').innerHTML = ['User turn', 'Assistant turn', 'Tool call', 'Subtool (nested)']
    .map((r) => `<div class="card">${r} — inspector shows tokens/duration/input/output in the real app.</div>`).join('');
}
function show(name) {
  for (const v of document.querySelectorAll('.view')) v.classList.add('hidden');
  ({ conv: '#view-conv', plugins: '#view-plugins', settings: '#view-settings', traj: '#view-traj' })[name]
    && $( { conv: '#view-conv', plugins: '#view-plugins', settings: '#view-settings', traj: '#view-traj' }[name]).classList.remove('hidden');
}
document.querySelectorAll('[data-nav]').forEach((b) =>
  b.addEventListener('click', () => { renderPlugins(); renderSetTabs(); show(b.dataset.nav); }));
$('#new-session').addEventListener('click', () => {
  S.sessions.unshift({ id: 's' + Date.now(), title: 'New Session', ws: S.ws[0] });
  renderSessions(); show('conv');
});
$('#send').addEventListener('click', () => {
  const v = $('#box').value.trim(); if (!v) return;
  const d = document.createElement('div'); d.className = 'msg user'; d.textContent = v;
  $('#msgs').appendChild(d); $('#box').value = '';
  if (v === '/model') $('#model-chip').textContent = 'model: deepseek-chat · effort: default (/model popup in real app)';
  if (v === '/plan') { $('#rightbar').classList.remove('hidden'); $('#right-body').textContent = 'Plan mode: submitted plans open here for review (prototype).'; }
});
$('#theme-btn').addEventListener('click', () => {
  const b = document.body;
  b.dataset.theme = b.dataset.theme === 'light' ? 'dark' : 'light';
});
$('#panel-btn').addEventListener('click', () => $('#rightbar').classList.toggle('hidden'));
document.querySelectorAll('[data-rt]').forEach((b) => b.addEventListener('click', () => {
  $('#rightbar').classList.remove('hidden');
  $('#right-body').textContent = b.dataset.rt + ' tab — structure only in prototype.';
}));
renderWs(); renderSessions(); renderPlugins(); renderSetTabs(); renderTraj();
