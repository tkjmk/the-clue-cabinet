const PAGE = 40; // clues shown per shelf before "Show more"
const form = document.querySelector<HTMLFormElement>('#filters')!;
const shelves = [...document.querySelectorAll<HTMLElement>('.shelf')];
const items = new Map(shelves.map((s) => [s, [...s.querySelectorAll<HTMLLIElement>('.catalogue > li')]]));
const count = document.querySelector<HTMLElement>('#count')!;
const none = document.querySelector<HTMLElement>('#none')!;
const more = document.querySelector<HTMLButtonElement>('#show-more')!;
let limit = PAGE;
let deep: Record<string, string> | null = null;

const keys = ['q', 'collection', 'difficulty', 'rating', 'from', 'to', 'publication', 'sort', 'view'] as const;
const defaults: Record<string, string> = { sort: 'newest', view: 'list' };

// Restore filters from the address, so a filtered view can be bookmarked.
const params = new URLSearchParams(location.search);
for (const key of keys) {
  const value = params.get(key);
  const field = form.elements.namedItem(key) as HTMLInputElement | RadioNodeList | null;
  if (value && field) field.value = value;
}
const wanted = params.getAll('technique');
for (const box of form.querySelectorAll<HTMLInputElement>('input[name="technique"]'))
  box.checked = wanted.includes(box.value);
(form.elements.namedItem('favourite') as HTMLInputElement).checked = params.has('favourite');
if ([...params.keys()].some((k) => !['q', 'sort', 'view', 'collection'].includes(k)))
  form.querySelector<HTMLDetailsElement>('.more-filters')!.open = true;

async function apply() {
  const data = new FormData(form);
  const get = (k: string) => String(data.get(k) ?? '');
  const techniques = data.getAll('technique').map(String);
  const words = get('q').toLowerCase().split(/\s+/).filter(Boolean);
  if (data.has('deep') && !deep) {
    try { deep = await (await fetch('/search-index.json')).json(); }
    catch { count.textContent = 'Answers and notes could not be loaded. Check your connection.'; }
  }

  const matches = (li: HTMLLIElement) => {
    const d = li.dataset;
    const haystack = d.text + (data.has('deep') && deep ? ' ' + deep[d.id!] : '');
    return (
      words.every((w) => haystack.includes(w)) &&
      (!get('collection') || d.collection === get('collection')) &&
      (!techniques.length || techniques.some((t) => d.techniques!.split(' ').includes(t))) &&
      (!get('difficulty') || d.difficulty === get('difficulty')) &&
      (!get('rating') || (d.rating !== '' && Number(d.rating) >= Number(get('rating')))) &&
      (!get('from') || d.date! >= get('from')) &&
      (!get('to') || d.date! <= get('to')) &&
      (!data.has('favourite') || d.favourite === '1') &&
      (!get('publication') || d.publication === get('publication'))
    );
  };

  const sort = get('sort');
  const score = (li: HTMLElement) => (li.dataset.rating === '' ? null : Number(li.dataset.rating));
  const compare = (a: HTMLElement, b: HTMLElement) => {
    if (sort === 'newest') return b.dataset.date!.localeCompare(a.dataset.date!);
    if (sort === 'oldest') return a.dataset.date!.localeCompare(b.dataset.date!);
    const x = score(a), y = score(b);
    if (x == null || y == null) return x == null ? (y == null ? 0 : 1) : -1; // unrated last
    return sort === 'rating' ? y - x : x - y;
  };

  let total = 0;
  let hiddenByLimit = false;
  for (const shelf of shelves) {
    const list = items.get(shelf)!;
    list.sort(compare);
    shelf.querySelector('.catalogue')!.append(...list);
    let shown = 0;
    for (const li of list) {
      const ok = matches(li);
      if (ok) shown++;
      li.hidden = !ok || shown > limit;
    }
    total += shown;
    hiddenByLimit ||= shown > limit;
    const chosen = get('collection');
    shelf.hidden = chosen ? shelf.dataset.shelf !== chosen : shown === 0 && list.length > 0;
  }

  document.querySelector<HTMLElement>('#shelves')!.dataset.view = get('view');
  count.textContent = `${total} ${total === 1 ? 'clue' : 'clues'}`;
  none.hidden = total > 0;
  more.hidden = !hiddenByLimit;

  const next = new URLSearchParams();
  for (const key of keys) if (get(key) && get(key) !== defaults[key]) next.set(key, get(key));
  techniques.forEach((t) => next.append('technique', t));
  if (data.has('favourite')) next.set('favourite', '1');
  history.replaceState(null, '', next.size ? `?${next}` : location.pathname);
}

form.addEventListener('input', () => { limit = PAGE; apply(); });
form.addEventListener('change', () => apply());
form.addEventListener('submit', (e) => e.preventDefault());
form.addEventListener('reset', () => setTimeout(() => {
  for (const el of form.querySelectorAll<HTMLInputElement>('input[type="search"], input[type="date"]')) el.value = '';
  limit = PAGE;
  apply();
}));
more.addEventListener('click', () => { limit += PAGE; apply(); });
apply();
