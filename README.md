# Sugar and Two Clues

*A Journal of Cryptic Construction.* A static website built with Astro. Your clues are Markdown files; there is no database and no login.

**Keep the GitHub repository private.** Drafts and private notes are left out of the website, but they are still files in the repository. A public repository would let anyone read them.

---

## 1. One-off setup on your computer

1. Install **Node.js 24 LTS** from <https://nodejs.org>.
2. Install **GitHub Desktop** from <https://desktop.github.com> and sign in (make a free GitHub account if needed).
3. Install a text editor such as **Visual Studio Code**.
4. Unzip this project somewhere permanent, for example `Documents/the-clue-cabinet`.

### Preview the site locally

Open a terminal in the project folder (in GitHub Desktop: *Repository → Open in Terminal* or *Command Prompt*) and run:

```
npm install        # first time only
npm run dev
```

Open the address it prints (usually <http://localhost:4321>). Saved changes appear straight away. Stop it with `Ctrl+C`. In preview you see drafts too, marked **Draft**.

## 2. Make it yours

| What | Where |
|---|---|
| Your name | `src/site.config.ts` |
| About page | `content/pages/about.md` |
| Web address | `astro.config.mjs` (after your first deployment) |
| Colours | the top of `src/styles/global.css` |
| New technique | one line in `src/utils/techniques.ts` |
| Home page introduction | `src/pages/index.astro` |

The sample entries are **fictional** (files beginning `demo-`). Delete them before adding your own, so that your first clue is No. 1:

- everything beginning `demo-` in `content/clues/original`, `content/clues/collected` and `content/workshop`.

## 3. Add your first real clue

```
npm run new -- original
```

This creates, for example, `content/clues/original/clue-001.md` as a draft. Fill it in:

```yaml
---
id: clue-001               # never change this: it is the page address
type: original
status: draft              # "published" puts it on the site
clue: "Your clue here (6)"
answer: ANSWER
enumeration: 6             # several words: "3,4" or "5-2"
date_created: 2026-12-14
techniques:
  - anagram
---

## Inspiration

Write freely here. This is the "construction notes" section.
```

Then preview it, change `status: draft` to `status: published`, and publish (section 7).

**YAML rules that prevent most errors**

- Put quotation marks round any text containing a colon, `#`, or starting with a quote or bracket.
- Indent with spaces, never tabs, and keep the template's indentation.
- `answer` must have as many letters as `enumeration` says, or the build stops and names the file.
- A mistake in any file, even a draft, stops the whole build. The live site stays as it was until you fix it.

To edit a clue, open its file, change it, save and publish.

## 4. Parsing and ratings

```yaml
parsing:
  definition: Vehicle
  wordplay: CT (court) containing a reversal of RA (artist)
  components:                 # words exactly as they appear in the clue
    - text: takes in
      role: indicator         # definition | fodder | indicator | link | other
      explanation: Container indicator.
  operations:                 # in the order the solver performs them
    - type: reversal
      input: RA
      output: AR
      explanation: The artist comes back.
    - type: container
      input: CT around AR
      output: CART
  link_words: [as]
  explanation: Reverse RA, then put it inside CT.
  surface: A courtroom scene.

rating:
  overall: 8        # optional: leave out to average the four scores
  surface: 7
  wordplay: 8
  fairness: 9
  originality: 6
  assessment: "Why I gave these marks."
difficulty: medium  # easy | medium | hard | fiendish
favourite: true     # marks it as a favourite
featured: true      # shows it at the top of the home page
```

Parsing is entirely yours: nothing is interpreted automatically. Components with role `indicator` feed the indicator statistics.

## 5. Record a revision

Add an item to `drafts` (oldest first) and update `clue` to the new wording:

```yaml
drafts:
  - version: 1
    date: 2026-12-10
    clue: "First wording (6)"
    note: "Surface too stiff."
    outcome: abandoned      # or retained
  - version: 2
    date: 2026-12-14
    clue: "Revised wording (6)"
    note: "Better definition."
```

Visitors can compare any two versions side by side. A clue with one draft entry counts as unrevised.

## 6. Collected clues and the Brew Room

```
npm run new -- collected
npm run new -- workshop
```

For collected clues, `source.setter` is required. The wording is shown **only** if you set `show_clue: true` and give both `clue` and `permission`. Otherwise the page shows your notes and a link to the source.

Note that the answer, parsing components, notes and versions are still shown (behind reveal controls). If you do not have permission, do not quote the clue inside those fields. `private_notes` is never published.

### Linking to Minute Cryptic

Each clue file has a line `minute_cryptic_url:` in its frontmatter. Paste your Minute Cryptic link after it and the clue page shows a small "Solve on Minute Cryptic" link at the top. Leave it empty and nothing appears. It must be a full address starting with `https://`.

### The mascot

The sugar cube ("Dr. Cane") is drawn in `src/components/Mascot.astro`. It is a placeholder: replace that one file and the home page, 404 page and header logo all change. The round avatar in the footer and the favicon come from `public/sugarcane.png`, `public/favicon.png` and `public/apple-touch-icon.png`.

### Sections

Archive is **The Sugar Bowl**, Workshop is **The Brew Room**, Ledger is **The Sugar Count**, About is **About the Brew**. The web addresses are unchanged (`/archive/`, `/workshop/`, `/ledger/`, `/about/`). The site opens in the light theme; Dark and System are one click away.

### Publishing and unpublishing

`status: published` shows an entry. `status: draft` (or no status at all) keeps it off the site. Unpublishing removes it at the next deployment, but copies may survive in search engine caches.

Anything you put in the `public/` folder, including `public/images/`, is **always** public. To use an image in your notes, place it in `public/images/` and write `![description](/images/name.jpg)`.

## 7. Git, in plain terms

Git keeps a dated snapshot each time you **commit**.

### First upload (once)

1. GitHub Desktop → *File → Add local repository* → choose the project folder.
2. It says the folder is not a repository: click **create a repository**, then *Create repository*.
3. Click **Publish repository**. Leave **Keep this code private** ticked.

Use GitHub Desktop rather than dragging files onto the GitHub website: web upload does not unzip, and can miss hidden files such as `.gitignore` and `.nvmrc`.

### Every time you change something

1. Check it with `npm run dev`.
2. In GitHub Desktop, write a short summary that says *why*, for example "clue-004: moved definition to the front".
3. Click **Commit to main**, then **Push origin**.
4. Cloudflare rebuilds the site automatically, usually within a few minutes.

### Looking back

- The **History** tab lists every change and shows old and new text side by side.
- To recover an old draft, open the commit and copy the text you want.
- To undo a whole commit, right-click it → *Revert changes in commit*, then push.

Your writing is all in `content/`, separate from the code in `src/`.

## 8. Make it live (Cloudflare)

Cloudflare now directs new Astro sites to **Workers** rather than Pages. Both are Cloudflare hosting with automatic deployment from GitHub; this project is set up for Workers. Dashboard labels change from time to time.

1. Create a free account at <https://dash.cloudflare.com>.
2. Open **Workers & Pages → Create application → Import a repository**.
3. Connect GitHub and allow access to the `the-clue-cabinet` repository only.
4. Set:
   - Project name: `the-clue-cabinet` (must match `name` in `wrangler.jsonc`)
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
5. **Save and Deploy.** You get an address like `https://the-clue-cabinet.YOURNAME.workers.dev`.
6. Put that address in `astro.config.mjs` (replacing `https://the-clue-cabinet.pages.dev`), commit and push. This corrects the sitemap and link previews.

No environment variables are required. `SITE_URL` is an optional build variable that overrides the address. The Node version comes from `.nvmrc`.

**If you prefer Pages:** choose the Pages option when creating the application, with build command `npm run build` and output directory `dist`.

### Custom domain

In your Worker: **Settings → Domains & Routes → Add → Custom domain**. The domain must be managed in the same Cloudflare account (you can buy one there, or move an existing domain's nameservers to Cloudflare). Then update the address in `astro.config.mjs`.

## 9. Checks

```
npm run build     # builds into dist/, validating every file
npm test          # statistics, and that drafts are absent from dist/
npm run check     # type checking
```

## 10. How it is laid out

```
content/            your writing
  clues/original/
  clues/collected/
  workshop/         working notes
  pages/about.md
src/
  content.config.ts the schema every file is checked against
  pages/            one file per page
  layouts/ components/ styles/ scripts/ utils/
public/             files copied as they are (icon, sharing image)
tests/  scripts/
astro.config.mjs  wrangler.jsonc
```

A private editor could be added later (for example a Git-based CMS) that writes these same Markdown files, without rebuilding the site.

## Good to know

- **Reveal controls are a courtesy, not a lock.** A published answer is in the page source, so a determined visitor can find it.
- **Statistics** ignore the demo entries once a real original clue is published. The draft count covers draft clues and workshop notes.
- **Search** covers wording, title, setter and publication. Answers and notes are searched only when the visitor ticks the box.
- **Very large archives:** 40 clues per collection are shown at a time, but the whole list loads with the page. Beyond a few thousand it would be worth splitting.
- Numbers come from the id (`clue-007` is No. 7; `collected-003` is No. C3).
