import { $, esc, coord, point, icon } from './hud.js';

// The web editor and MCP clients use the same commands and lease rules.
export function board(hud, state, view, modal, select, refresh, toast) {
  let world,
    secret = '',
    leases = {};
  async function load() {
    const r = await fetch('/api/world', { cache: 'no-store' });
    if (!r.ok) throw Error('World server unavailable');
    world = await r.json();
    const next = world.tasks.filter((t) => t.result).map((t) => t.result);
    if (JSON.stringify(hud.custom) !== JSON.stringify(next)) {
      hud.custom = next;
      refresh();
    }
  }
  async function call(name, args) {
    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
    };
    if (secret) headers.Authorization = 'Bearer ' + secret;
    const r = await fetch('/mcp', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 1,
        method: 'tools/call',
        params: { name, arguments: args },
      }),
    });
    if (!r.ok) throw Error(r.status === 401 ? 'Enter the server token' : 'Server refused this request');
    const { result } = await r.json(),
      text = result.content[0].text;
    if (result.isError) throw Error(text);
    return JSON.parse(text);
  }
  async function update(name, args) {
    try {
      if ($('secret')) secret = $('secret').value;
      const res = await call(name, args);
      if (name === 'claim_task') leases[args.id] = res.lease;
      if (name === 'release_task' || name === 'publish_place') delete leases[args.id];
      await open();
    } catch (e) {
      $('notice').textContent = e.message;
    }
  }
  async function open() {
    try {
      await load();
    } catch (e) {
      toast(e.message);
      return;
    }
    const at = state.dest ? point(state.dest) : [Math.round(view.x), Math.round(view.y)];
    modal(
      'World tasks',
      `<p>Share map work with contributors or connect an OpenCode or Claude Code agent via MCP.</p>
      <code class="endpoint">${esc(location.origin)}/mcp</code>
      ${world.requiresToken ? '<input id="secret" type="password" placeholder="Server token" autocomplete="off">' : ''}
      <form id="newTask"><small>Task location · ${state.dest ? 'waypoint' : 'map center'} · ${coord(at)}</small>
      <input id="taskText" required maxlength="180" placeholder="Place to map or verify">
      <div class="row"><input id="assignee" maxlength="64" placeholder="Assign to (optional)"><button class="primary">Add task</button></div></form>
      <div id="notice" role="status"></div><div id="board"></div>`,
    );
    if ($('secret')) $('secret').value = secret;
    $('newTask').onsubmit = (e) => {
      e.preventDefault();
      const assigned = $('assignee').value.trim();
      update('add_task', { at, title: $('taskText').value, ...(assigned ? { assigned } : {}) });
    };
    for (const t of [...world.tasks].reverse()) {
      const row = document.createElement('section'),
        id = t.id;
      row.className = 'job';
      row.innerHTML = `<button class="jobTitle">${icon('map-pin')}<span>${esc(t.title)}</span></button>
        <p>#${id} · ${esc(t.status)} · ${esc(t.worker || t.assigned || 'Anyone')}</p>`;
      row.querySelector('button').onclick = () => {
        $('dialog').close();
        select(t.result || [t.title, '', ...t.at, 'place']);
      };
      if (t.status === 'open') {
        row.insertAdjacentHTML(
          'beforeend',
          `<form class="row"><input required maxlength="64" placeholder="Contributor name"><button>Claim</button></form>`,
        );
        row.querySelector('form').onsubmit = (e) => {
          e.preventDefault();
          update('claim_task', { id, worker: row.querySelector('input').value });
        };
      } else if (t.status === 'claimed' && leases[id]) {
        row.insertAdjacentHTML(
          'beforeend',
          `<form><small>Publish at the task pin · one-hour claim</small>
          <div class="row"><input name="label" required maxlength="100" placeholder="Place name"><select name="kind">${world.kinds.map((k) => `<option>${k}</option>`).join('')}</select></div>
          <input required name="source" placeholder="Source or survey notes" maxlength="250">
          <div class="row"><button>Publish place</button><button type="button">Release</button></div></form>`,
        );
        row.querySelector('[type=button]').onclick = () =>
          update('release_task', { id, lease: leases[id] });
        row.querySelector('form').onsubmit = (e) => {
          e.preventDefault();
          const form = new FormData(e.target);
          update('publish_place', {
            id,
            lease: leases[id],
            at: t.at,
            name: form.get('label'),
            kind: form.get('kind'),
            source: form.get('source'),
          });
        };
      } else if (t.source) row.insertAdjacentHTML('beforeend', `<small>${esc(t.source)}</small>`);
      $('board').append(row);
    }
  }
  load().catch(() => {});
  setInterval(() => {
    if (!document.hidden) load().catch(() => {});
  }, 12000);
  return open;
}
