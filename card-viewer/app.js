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
  let previewObserver;
  let appliedSearch = '';
  let onlyModified = false;
  let onlyUnvetted = false;
  const vetted = new Set(Object.keys(data.vetted || {}));
  let modified = new Set(data.modified || []);
  app.innerHTML = `<a class="back-link" href="/">All decks</a><section class="heading"><div><p class="eyebrow">DECK</p><h1>${escapeText(data.deck)}</h1></div><div class="search-controls"><label>Find a card <input id="search" type="search" placeholder="Search text, ID or tags"></label><div class="filters"><label class="modified-filter"><input id="modified-only" type="checkbox"> Only modified cards</label><label class="modified-filter"><input id="unvetted-only" type="checkbox"> Only unvetted cards</label><button id="clear-modified" type="button">Clear marks</button></div><p id="tracking-status" role="status" class="tracking-hint"></p></div></section><p id="count" class="count"></p><div id="card"></div><nav class="navigation" aria-label="Card navigation"><button id="previous">Previous</button><button id="next" tabindex="2">Next</button></nav><section class="keyboard-tutorial" aria-label="Keyboard shortcuts"><p class="shortcuts">Tab: review note, then Next · ← / → previous or next · / search · R review note · E edit card · W toggle vetted · Ctrl/⌘ + Enter save · Esc unfocus</p></section>`;
  const card = document.querySelector('#card');
  const search = document.querySelector('#search');
  const modifiedOnly = document.querySelector('#modified-only');
  const unvettedOnly = document.querySelector('#unvetted-only');
  const clearModified = document.querySelector('#clear-modified');
  const trackingStatus = document.querySelector('#tracking-status');
  const previous = document.querySelector('#previous');
  const next = document.querySelector('#next');

  function render() {
    previewObserver?.disconnect();
    const item = cards[index];
    document.querySelector('#count').textContent = `${cards.length} ${cards.length === 1 ? 'card' : 'cards'}${appliedSearch || onlyModified || onlyUnvetted ? ' found' : ''}`;
    previous.disabled = index === 0 || !item;
    next.disabled = !item || index >= cards.length - 1;
    if (!item) { card.innerHTML = '<div class="empty">No cards match the current filters.</div>'; return; }
    // Card text is trusted local HTML from the workspace CSV; metadata is escaped.
    card.innerHTML = `<article class="card"><div class="card-meta"><span>${escapeText(item.ID)}${modified.has(item.ID) ? ' · Modified' : ''}</span><span>${escapeText(item.Tags)} <span class="mark-state">${feedback[item.ID] ? ' · Marked for review' : ''}</span></span><span id="position" aria-label="Card position">${index + 1} / ${cards.length}</span><button type="button" class="edit-button">Edit card</button></div><iframe class="anki-preview" title="Anki card answer" tabindex="-1"></iframe><p class="reverse">Add reverse: ${escapeText(item['Add reverse'] || '—')}</p><div class="feedback"><form><label for="review-note">What should be changed?</label><textarea id="review-note" tabindex="1" maxlength="10000" placeholder="Describe the error or how you would like this card changed.">${escapeText(feedback[item.ID]?.note || '')}</textarea><div class="feedback-actions"><span class="feedback-status" role="status"></span></div></form></div></article>`;
    card.querySelector('.edit-button').addEventListener('click', startEditing);
    card.querySelector('form').addEventListener('submit', event => { event.preventDefault(); saveCurrent(); });
    renderPreview(item);
  }

  function renderPreview(item) {
    const frame = card.querySelector('.anki-preview');
    const answer = data.answerTemplate
      .replace(/{{#Extra}}([\s\S]*?){{\/Extra}}/g, (_, content) => item.Extra ? content : '')
      .replace(/{{(FrontSide|Back|Extra)}}/g, (_, field) => item[field === 'FrontSide' ? 'Front' : field] || '');
    frame.addEventListener('load', () => {
      if (!frame.isConnected) return;
      const doc = frame.contentDocument;
      doc.addEventListener('keydown', handleKeydown);
      const resize = () => {
        const style = frame.contentWindow.getComputedStyle(doc.body);
        frame.style.height = `${Math.ceil(doc.body.getBoundingClientRect().height + parseFloat(style.marginTop) + parseFloat(style.marginBottom))}px`;
      };
      previewObserver?.disconnect();
      previewObserver = new ResizeObserver(resize);
      previewObserver.observe(doc.body);
      resize();
    });
    frame.srcdoc = `<!doctype html><html><head><meta charset="utf-8"><base href="/media/${encodeURIComponent(deck)}/"><link rel="stylesheet" href="/anki-card.css"><script>window.MathJax = {options: {enableMenu: false}};</script><script defer src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js" onerror="parent.document.documentElement.classList.add('math-unavailable')"></script></head><body class="card">${answer}</body></html>`;
  }

  async function startEditing() {
    if (busy || editing || !cards[index] || !(await saveCurrent())) return;
    const item = cards[index];
    const original = {...item};
    editing = true;
    previewObserver?.disconnect();
    card.innerHTML = `<article class="card edit-card"><div class="card-meta"><strong>Edit ${escapeText(item.ID)}</strong><span>HTML and MathJax are supported</span></div><form id="card-editor">${['Front', 'Back', 'Extra', 'Add reverse', 'Tags'].map(name => `<label>${escapeText(name)}<textarea data-field="${escapeText(name)}" rows="${name === 'Back' ? 10 : name === 'Front' || name === 'Extra' ? 4 : 1}">${escapeText(item[name])}</textarea></label>`).join('')}<div class="editor-actions"><button type="submit">Save card</button><button type="button" id="cancel-edit">Cancel</button><span id="edit-status" role="status"></span></div></form></article>`;
    previous.disabled = next.disabled = true;
    search.disabled = modifiedOnly.disabled = unvettedOnly.disabled = clearModified.disabled = true;
    card.querySelector('#cancel-edit').addEventListener('click', () => { editing = false; search.disabled = modifiedOnly.disabled = unvettedOnly.disabled = clearModified.disabled = false; render(); });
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
        search.disabled = modifiedOnly.disabled = unvettedOnly.disabled = clearModified.disabled = false;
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

  async function toggleVetted() {
    if (busy || editing || filtering || !cards[index] || !(await saveCurrent())) return;
    const item = cards[index];
    const value = !vetted.has(item.ID);
    busy = true;
    const note = card.querySelector('#review-note');
    note.readOnly = true;
    trackingStatus.textContent = 'Saving vetted status…';
    try {
      const response = await fetch('/api/vetted/' + encodeURIComponent(deck), {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({card_id: item.ID, vetted: value})
      });
      if (!response.ok) throw new Error(await response.text());
      if (value) vetted.add(item.ID); else vetted.delete(item.ID);
      trackingStatus.textContent = value ? `${item.ID} marked as vetted.` : `${item.ID} marked as unvetted.`;
      if (onlyUnvetted) applyFilters(index);
      else render();
    } catch (error) {
      trackingStatus.textContent = `Could not save vetted status: ${error.message}`;
    } finally {
      busy = false;
      note.readOnly = false;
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

  function applyFilters(preferredIndex = 0) {
    const query = appliedSearch.toLocaleLowerCase();
    cards = data.cards.filter(item => (!onlyModified || modified.has(item.ID)) &&
      (!onlyUnvetted || !vetted.has(item.ID)) &&
      Object.values(item).some(value => String(value || '').toLocaleLowerCase().includes(query)));
    index = Math.max(0, Math.min(preferredIndex, cards.length - 1));
    render();
  }
  let filtering = false;
  async function changeFilters() {
    if (filtering || editing) return;
    filtering = true;
    if (busy || !(await saveCurrent())) {
      search.value = appliedSearch;
      modifiedOnly.checked = onlyModified;
      unvettedOnly.checked = onlyUnvetted;
    } else {
      appliedSearch = search.value;
      onlyModified = modifiedOnly.checked;
      onlyUnvetted = unvettedOnly.checked;
      applyFilters();
    }
    filtering = false;
  }
  search.addEventListener('input', changeFilters);
  modifiedOnly.addEventListener('change', changeFilters);
  unvettedOnly.addEventListener('change', changeFilters);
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
  function handleKeydown(event) {
    const target = event.target;
    if (event.key === 'Escape') {
      event.preventDefault();
      target.ownerDocument.activeElement?.blur();
      document.activeElement?.blur();
      return;
    }
    if (editing) {
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { event.preventDefault(); card.querySelector('#card-editor')?.requestSubmit(); }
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
    else if (event.key.toLowerCase() === 'w' && !event.repeat) { event.preventDefault(); toggleVetted(); }
    else if (event.key.toLowerCase() === 'e') { event.preventDefault(); startEditing(); }
    else if (event.key.toLowerCase() === 'r') { const note = card.querySelector('textarea'); if (note) { event.preventDefault(); note.focus(); } }
  }
  document.addEventListener('keydown', handleKeydown);
  render();
}
start().catch(error => { app.textContent = `Unable to load cards: ${error.message}`; });
