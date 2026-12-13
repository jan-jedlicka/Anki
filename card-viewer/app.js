const app = document.querySelector('#app');
const escapeText = text => String(text ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const deck = decodeURIComponent(location.pathname.split('/').filter(Boolean)[0] || '');

async function getJSON(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(await response.text());
  return response.json();
}

async function start() {
  if (!deck) {
    const decks = await getJSON('/api/decks');
    app.innerHTML = `<section class="intro"><p class="eyebrow">YOUR DECKS</p><h1>Browse your cards</h1><p>Choose a deck to preview its cards before importing them into Anki.</p></section><div class="deck-list">${decks.map(name => `<a class="deck-link" href="/${encodeURIComponent(name)}"><strong>${escapeText(name)}</strong><span>Open deck</span></a>`).join('') || '<p>No decks found.</p>'}</div>`;
    return;
  }
  const data = await getJSON('/api/decks/' + encodeURIComponent(deck));
  const feedback = await getJSON('/api/feedback/' + encodeURIComponent(deck));
  let cards = data.cards;
  let index = 0;
  let busy = false;
  let editing = false;
  let appliedSearch = '';
  let onlyModified = false;
  let modified = new Set(data.modified || []);
  app.innerHTML = `<a class="back-link" href="/">All decks</a><section class="heading"><div><p class="eyebrow">DECK</p><h1>${escapeText(data.deck)}</h1></div><div class="search-controls"><label>Find a card <input id="search" type="search" placeholder="Search text, ID or tags"></label><div class="filters"><label class="modified-filter"><input id="modified-only" type="checkbox"> Only modified cards</label><button id="clear-modified" type="button">Clear marks</button></div><p id="tracking-status" role="status" class="tracking-hint"></p></div></section><p id="count" class="count"></p><p class="shortcuts">Tab: review note, then Next · ← / → previous or next · / search · R review note · Ctrl/⌘ + Enter save</p><div id="card"></div><nav class="navigation" aria-label="Card navigation"><button id="previous">Previous</button><span id="position"></span><button id="next" tabindex="2">Next</button></nav>`;
  const card = document.querySelector('#card');
  const search = document.querySelector('#search');
  const modifiedOnly = document.querySelector('#modified-only');
  const clearModified = document.querySelector('#clear-modified');
  const trackingStatus = document.querySelector('#tracking-status');
  const previous = document.querySelector('#previous');
  const next = document.querySelector('#next');

  function render() {
    const item = cards[index];
    document.querySelector('#count').textContent = `${cards.length} ${cards.length === 1 ? 'card' : 'cards'}${appliedSearch || onlyModified ? ' found' : ''}`;
    document.querySelector('#position').textContent = item ? `${index + 1} / ${cards.length}` : '0 / 0';
    previous.disabled = index === 0 || !item;
    next.disabled = !item || index >= cards.length - 1;
    if (!item) { card.innerHTML = '<div class="empty">No cards match the current filters.</div>'; return; }
    // Card text is trusted local HTML from the workspace CSV; metadata is escaped.
    card.innerHTML = `<article class="card"><div class="card-meta"><span>${escapeText(item.ID)}${modified.has(item.ID) ? ' · Modified' : ''}</span><span>${escapeText(item.Tags)} <span class="mark-state">${feedback[item.ID] ? ' · Marked for review' : ''}</span></span><button type="button" class="edit-button">Edit card</button></div><div class="field"><h2>Front</h2><div class="content">${item.Front || ''}</div></div><div class="field answer"><h2>Back</h2><div class="content">${item.Back || ''}</div></div>${item.Extra ? `<div class="field extra"><h2>Extra</h2><div class="content">${item.Extra}</div></div>` : ''}<p class="reverse">Add reverse: ${escapeText(item['Add reverse'] || '—')}</p><div class="feedback"><form><label for="review-note">What should be changed?</label><textarea id="review-note" tabindex="1" maxlength="10000" placeholder="Describe the error or how you would like this card changed.">${escapeText(feedback[item.ID]?.note || '')}</textarea><div class="feedback-actions"><span class="feedback-status" role="status"></span></div></form></div></article>`;
    card.querySelector('.edit-button').addEventListener('click', startEditing);
    card.querySelector('form').addEventListener('submit', event => { event.preventDefault(); saveCurrent(); });
    if (window.MathJax?.typesetPromise) MathJax.typesetPromise([card]).catch(console.error);
  }

  async function startEditing() {
    if (busy || editing || !(await saveCurrent())) return;
    const item = cards[index];
    const original = {...item};
    editing = true;
    card.innerHTML = `<article class="card edit-card"><div class="card-meta"><strong>Edit ${escapeText(item.ID)}</strong><span>HTML and MathJax are supported</span></div><form id="card-editor">${['Front', 'Back', 'Extra', 'Add reverse', 'Tags'].map(name => `<label>${escapeText(name)}<textarea data-field="${escapeText(name)}" rows="${name === 'Back' ? 10 : name === 'Front' || name === 'Extra' ? 4 : 1}">${escapeText(item[name])}</textarea></label>`).join('')}<div class="editor-actions"><button type="submit">Save card</button><button type="button" id="cancel-edit">Cancel</button><span id="edit-status" role="status"></span></div></form></article>`;
    previous.disabled = next.disabled = true;
    search.disabled = modifiedOnly.disabled = clearModified.disabled = true;
    card.querySelector('#cancel-edit').addEventListener('click', () => { editing = false; search.disabled = modifiedOnly.disabled = clearModified.disabled = false; render(); });
    card.querySelector('#card-editor').addEventListener('submit', async event => {
      event.preventDefault();
      if (busy) return;
      const updated = {...original};
      card.querySelectorAll('[data-field]').forEach(input => { updated[input.dataset.field] = input.value; });
      const status = card.querySelector('#edit-status');
      busy = true;
      card.querySelectorAll('button, textarea').forEach(el => { el.disabled = true; });
      status.textContent = 'Saving…';
      try {
        const response = await fetch('/api/cards/' + encodeURIComponent(deck), {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({original, card: updated})});
        if (!response.ok) throw new Error(await response.text());
        Object.assign(item, updated);
        modified.add(item.ID);
        editing = false;
        search.disabled = modifiedOnly.disabled = clearModified.disabled = false;
        render();
      } catch (error) {
        status.textContent = `Could not save: ${error.message}`;
        card.querySelectorAll('button, textarea').forEach(el => { el.disabled = false; });
      } finally { busy = false; }
    });
    card.querySelector('[data-field="Front"]').focus();
  }

  async function saveCurrent() {
    const item = cards[index];
    const input = card.querySelector('textarea');
    if (!item || !input) return true;
    const note = input.value.trim();
    const status = card.querySelector('.feedback-status');
    if (note === (feedback[item.ID]?.note || '')) {
      status.textContent = note ? 'Note saved.' : '';
      return true;
    }
    if (busy) return false;
    busy = true;
    input.readOnly = true;
    previous.disabled = next.disabled = true;
    status.textContent = 'Saving…';
    try {
      const response = await fetch('/api/feedback/' + encodeURIComponent(deck), {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({card_id: item.ID, note})});
      if (!response.ok) throw new Error(await response.text());
      if (note) feedback[item.ID] = {note}; else delete feedback[item.ID];
      card.querySelector('.mark-state').textContent = note ? ' · Marked for review' : '';
      status.textContent = note ? 'Note saved.' : 'Mark removed.';
      return true;
    } catch (error) {
      status.textContent = `Could not save: ${error.message}`;
      return false;
    } finally {
      busy = false;
      input.readOnly = false;
      previous.disabled = index === 0;
      next.disabled = index >= cards.length - 1;
    }
  }

  async function move(offset) {
    if (busy || editing || index + offset < 0 || index + offset >= cards.length) return;
    const focusNote = document.activeElement === previous || document.activeElement === next;
    if (!(await saveCurrent())) return;
    index += offset;
    render();
    if (focusNote) card.querySelector('textarea')?.focus();
  }
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));

  function applyFilters() {
    const query = appliedSearch.toLocaleLowerCase();
    cards = data.cards.filter(item => (!onlyModified || modified.has(item.ID)) &&
      Object.values(item).some(value => String(value || '').toLocaleLowerCase().includes(query)));
    index = 0;
    render();
  }
  let filtering = false;
  async function changeFilters() {
    if (filtering || editing) return;
    filtering = true;
    if (busy || !(await saveCurrent())) {
      search.value = appliedSearch;
      modifiedOnly.checked = onlyModified;
    } else {
      appliedSearch = search.value;
      onlyModified = modifiedOnly.checked;
      applyFilters();
    }
    filtering = false;
  }
  search.addEventListener('input', changeFilters);
  modifiedOnly.addEventListener('change', changeFilters);
  clearModified.addEventListener('click', async () => {
    if (busy || !(await saveCurrent())) return;
    clearModified.disabled = true;
    trackingStatus.textContent = 'Clearing modified marks…';
    try {
      const response = await fetch('/api/changes/reset/' + encodeURIComponent(deck), {method: 'POST'});
      if (!response.ok) throw new Error(await response.text());
      modified.clear();
      trackingStatus.textContent = 'Modified marks cleared.';
      applyFilters();
    } catch (error) {
      trackingStatus.textContent = `Could not clear marks: ${error.message}`;
    } finally {
      clearModified.disabled = false;
    }
  });
  document.addEventListener('keydown', event => {
    const target = event.target;
    if (editing) {
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { event.preventDefault(); card.querySelector('#card-editor')?.requestSubmit(); }
      return;
    }
    if (event.key === 'Escape' && target.matches('#review-note')) {
      event.preventDefault();
      target.blur();
      return;
    }
    if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key === 'Enter' && target.matches('#review-note')) {
      event.preventDefault();
      saveCurrent();
      return;
    }
    if (event.ctrlKey || event.metaKey || event.altKey || target.isContentEditable || target.matches('input, textarea, select')) return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); previous.click(); }
    else if (event.key === 'ArrowRight') { event.preventDefault(); next.click(); }
    else if (event.key === '/') { event.preventDefault(); search.focus(); }
    else if (event.key.toLowerCase() === 'r') { const note = card.querySelector('textarea'); if (note) { event.preventDefault(); note.focus(); } }
  });
  render();
}
start().catch(error => { app.textContent = `Unable to load cards: ${error.message}`; });
