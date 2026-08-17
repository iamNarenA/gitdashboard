// Simple repo dashboard script
const username = 'iamNarenA'; // change if you want to reuse for another account
const perPage = 100;
const grid = document.getElementById('grid');
const stats = document.getElementById('stats');
const empty = document.getElementById('empty');
const searchInput = document.getElementById('search');
const sortSelect = document.getElementById('sort');
const profileLink = document.getElementById('profileLink');

profileLink.href = `https://github.com/${username}`;

let repos = [];

async function fetchRepos() {
  stats.textContent = 'Loading repositories…';
  try {
    const res = await fetch(`https://api.github.com/users/${username}/repos?per_page=${perPage}&sort=updated`);
    if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);
    const data = await res.json();
    repos = data;
    render();
  } catch (err) {
    stats.textContent = `Failed to load repos: ${err.message}`;
    console.error(err);
  }
}

function formatUpdatedAt(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString();
  } catch { return iso }
}

function langClass(language) {
  if (!language) return 'lang-default';
  return 'lang-' + language.replace(/\s+/g,'').replace(/[^a-zA-Z0-9_-]/g,'') ;
}

function render() {
  const q = searchInput.value.trim().toLowerCase();
  let list = repos.slice();

  // search filter
  if (q) {
    list = list.filter(r => {
      return (r.name && r.name.toLowerCase().includes(q)) ||
             (r.description && r.description.toLowerCase().includes(q)) ||
             (r.language && r.language.toLowerCase().includes(q));
    });
  }

  // sort
  const sort = sortSelect.value;
  if (sort === 'name') {
    list.sort((a,b)=> a.name.localeCompare(b.name));
  } else if (sort === 'stars') {
    list.sort((a,b)=> (b.stargazers_count||0) - (a.stargazers_count||0));
  } else if (sort === 'language') {
    list.sort((a,b)=> (a.language||'').localeCompare(b.language||''));
  } else { // updated
    list.sort((a,b)=> new Date(b.updated_at) - new Date(a.updated_at));
  }

  grid.innerHTML = '';
  if (list.length === 0) {
    empty.classList.remove('hidden');
  } else {
    empty.classList.add('hidden');
    for (const r of list) {
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = `
        <div class="title">
          <h3><a href="${r.html_url}" target="_blank" rel="noopener">${r.name}</a></h3>
          <div style="text-align:right; font-size:0.9rem; color:var(--muted)">${formatUpdatedAt(r.updated_at)}</div>
        </div>
        <p>${r.description ? escapeHtml(r.description) : '<span style="color:var(--muted)">No description</span>'}</p>
        <div class="meta">
          <span title="Language"><span class="dot ${langClass(r.language)}"></span>${r.language || '—'}</span>
          <span title="Stars">★ ${r.stargazers_count || 0}</span>
          <span title="Forks">🍴 ${r.forks_count || 0}</span>
          <a href="${r.html_url}" target="_blank" rel="noopener" style="margin-left:auto;color:var(--accent);text-decoration:none">Open ↗</a>
        </div>`;
      grid.appendChild(card);
    }
  }

  stats.textContent = `${list.length} of ${repos.length} repos shown`;
}

// simple HTML escape
function escapeHtml(s){
  return s.replace(/[&<>"']/g, function(m){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m]});
}

// event handlers
searchInput.addEventListener('input', debounce(render, 200));
sortSelect.addEventListener('change', render);

// debounce helper
function debounce(fn, ms=150){
  let t;
  return (...args)=>{ clearTimeout(t); t = setTimeout(()=>fn(...args), ms) }
}

// on load
fetchRepos();
