const page = document.querySelector<HTMLElement>('[data-clue]')!;
const reveals = [...page.querySelectorAll<HTMLDetailsElement>('details[data-reveal]')];
const main = ['answer', 'parsing', 'notes'];
const keep = page.querySelector<HTMLInputElement>('#keep')!;

const read = (store: () => Storage, key: string) => {
  try { return store().getItem(key); } catch { return null; }
};
const write = (store: () => Storage, key: string, value: string) => {
  try { store().setItem(key, value); } catch {}
};

keep.checked = read(() => localStorage, 'keep-open') === '1';
for (const d of reveals) {
  // Remembered for this page during this visit only, unless "keep open" is on.
  const key = `reveal:${page.dataset.clue}:${d.dataset.reveal}`;
  d.open = read(() => sessionStorage, key) === '1' || (keep.checked && main.includes(d.dataset.reveal!));
  d.addEventListener('toggle', () => write(() => sessionStorage, key, d.open ? '1' : '0'));
}
keep.addEventListener('change', () => {
  write(() => localStorage, 'keep-open', keep.checked ? '1' : '0');
  if (keep.checked) for (const d of reveals) if (main.includes(d.dataset.reveal!)) d.open = true;
});

// Side-by-side comparison, with the words that differ picked out.
const compare = page.querySelector<HTMLElement>('.compare');
if (compare) {
  const drafts: [number, string][] = JSON.parse(compare.dataset.drafts!);
  const selects = [...compare.querySelectorAll('select')];
  const outputs = [...compare.querySelectorAll<HTMLElement>('.compared')];

  const common = (a: string[], b: string[]) => {
    const t = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--)
      for (let j = b.length - 1; j >= 0; j--)
        t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
    const keptA = new Set<number>(), keptB = new Set<number>();
    for (let i = 0, j = 0; i < a.length && j < b.length; ) {
      if (a[i] === b[j]) { keptA.add(i++); keptB.add(j++); }
      else if (t[i + 1][j] >= t[i][j + 1]) i++;
      else j++;
    }
    return [keptA, keptB];
  };

  const draw = () => {
    const words = selects.map((s) => drafts[Number(s.value)][1].split(/\s+/));
    const kept = common(words[0].map((w) => w.toLowerCase()), words[1].map((w) => w.toLowerCase()));
    words.forEach((list, side) => {
      outputs[side].replaceChildren(
        ...list.flatMap((w, i) => {
          if (kept[side].has(i)) return [w, ' '];
          const el = document.createElement(side ? 'ins' : 'del');
          el.textContent = w;
          return [el, ' '];
        }),
      );
    });
  };
  selects.forEach((s) => s.addEventListener('change', draw));
  draw();
}
