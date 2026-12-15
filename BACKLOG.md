# BACKLOG

IDs: B- (bug), F- (feature), D- (planning/design), one running series. Priority: High, Medium, Low.

The user's original request (2026-11-18):

> Jag vill göra en webbsida där man kan tvätta text från konstig input och göra den till ren text. Vill ha inställningar för alla saker den kan rensa upp. Efteråt vill jag kunna se före- efter med ett sätt som gör det lätt att se skillnaden. Ta med radräknare. Man ska kunna se en logg där alla ändringar visas. Markerar man ett stycke text i någa av rutorna så ska man i förebilden se markeringar där det finns saker som rensas bort. Pekar man på markeringarna (även texten som normalt inte syns måste på något sätt visas här) så ser man vad det är för typ av tecken, och vilken regel som flaggade den. Använda temat med glas till sidan

The user's additions during the first run (2026-11-18):

> Aktivera alla rensningsval som standard. Ta med val för dubbla mellanslag i text. Extra mellanslag som ligger mellan riktiga tecken och retur för ny rad, t ex "detta är en mening. " Inställningar för fel sätt att hantera text ska också finnas "detta är en mening !".

## Proposed runs

Prioritised for: the user's latest wishes.

- **A** – strong model, medium level – Typography rules off by default
  - F-026 – Switch "Long dashes" off by default and move it to the group "Stronger clean-up (off by default)", so a standard wash keeps – and —
  - Approved 2026-12-15 ("Kör alla rek och anpassning"). Question (F-026): also "Curly quotes" and "Ellipsis character", which likewise replace correct typography? Recommendation: yes, all three.
- **B** – strong model, high level – Presets for quick switching (builds on A)
  - F-028 – Ready-made presets plus your own saved presets, chosen with one tap next to the clean text and in the settings, so switching between kinds of text takes a second
  - Approved 2026-12-15 with the recommendations. Question (F-028): which ready-made presets? Recommendation: Standard (today's defaults), Gentle (only invisible and broken characters, keeps layout and typography), From PDF (Standard + join broken lines), Plain ASCII (everything, including accents, emoji and typography), plus All on / All off as today.
  - Question (F-028): can visitors save their own presets with a name (kept in this browser only, like the settings)? Recommendation: yes, with rename and delete.
  - Question (F-028): where does the quick switch sit? Recommendation: a compact "Preset: Standard" choice in the clean-text header (always in view, also on phones) and the same list at the top of the settings; when a switch is changed by hand it reads "Standard (changed)".

## Open

### F-026 – Long dashes off by default
Done 2026-12-15. Long dashes, Curly quotes and Ellipsis character are off by default and sit in "Stronger clean-up (off by default)"; Typography keeps Special hyphens and Bullet symbols. Visitors whose settings were stored by the very first version get the new defaults; anyone who switched a rule on later keeps it. Also: the space before punctuation after an ellipsis ("wait… !") is removed.
Priority: High
The user (2026-12-15): "– rättades till -. Det borde inte vara standard, vad är det för inställning?" The rule is "Long dashes" (Typography), on by default since the owner asked for all rules on (2026-11-18). Change: off by default and moved to the last group "Stronger clean-up (off by default)" (decision D-010: rules that are off by default live there; a test checks it). Visitors who switched it on themselves keep their choice; everyone else gets the new default (only own changes are stored). Open question on Curly quotes and Ellipsis in Proposed runs.

### F-028 – Presets for quick switching
Status: Pågår (2026-12-15, branch claude/wizardly-euler-xwoz5h)
Priority: High
The user (2026-12-15): "Vi skulle behöva kunna göra presets på Cleanup också. Så att att man snabbt kan skifta". Today there are only the buttons Standard, All on and All off inside the settings. Proposal: ready-made presets for common kinds of text, the visitor's own named presets saved in this browser (settings only, never text, as decided for F-007), and a quick switch in the clean-text header as well as in the settings; a preset that has been changed by hand shows as changed. Open questions in Proposed runs. Builds on F-026, since the defaults decide what "Standard" contains.

### D-027 – Possible filler in the page text (rules v1.17)
Priority: Low
Found when adapting to rules v1.17 (no filler; a setting gets a description only when its name is not enough, in one short line). Candidates, not changed without a go-ahead: the rule descriptions under every switch (most are two lines; the 2026-12-09 review called them a strength, so this is a judgement call), and the hero intro under "Wash your text". Proposal: keep the hero; shorten rule descriptions to one line where the name already says most of it.

## Done

### F-025 – Log rows with context
Done 2026-12-10. Each log row shows the change inside up to 8 characters of dimmed surrounding text and a plain name ("em dash → hyphen", "zero width space removed", "3 spaces removed"); the separate Became column is gone (the snippet shows both). Narrower columns on wide screens, three lines per row on phones. The copied log gains a Change column. Clicking a row still opens the mark.
Priority: Medium
Review item 10. "Was" and "Became" show a lone tiny character (a dash, a quote) that cannot be read without hovering; on wide screens the columns are spread far apart. Change: the character with 6–8 characters of dimmed surrounding text and its plain name ("em dash → hyphen"); a narrower table.

### F-024 – Calmer comparison
Done 2026-12-10. Changed rows are no longer tinted; only the line-number gutter shows a changed line. Removal markers in the After column are thin and neutral, and turn pink together with their Before mark when it is pointed at, focused, tapped or part of a selection.
Priority: Medium
Review item 8. The After column carries a red marker at every place something was removed, and whole changed rows are tinted; in a real document nearly every row is changed, so the tint says nothing and lowers the contrast of the marks. Change: tint only the line numbers; removal markers in After faint and neutral, turning red when the matching mark is pointed at or selected.

### F-023 – Marks readable and tappable on phones
Done 2026-12-10. Labels on invisible characters at least 10.5px (11px on phones), more line height in the comparison on phones, invisible tap areas around marks on touch screens (a tap a few pixels outside a mark opens it), line numbers in the stronger secondary colour. Also: the top bar is now 93% opaque, since text under it still showed through at 85%.
Priority: Medium
Review item 9. Labels on invisible characters render at about 9px; tap areas are about 32×15px, single characters about 15×15px; unchanged line numbers 3.5–3.9:1 in the light theme. Change: labels at least 10.5–11px, a little more line height on phones, invisible larger tap areas, line numbers in the stronger secondary colour.

### F-022 – Copy bar on phones
Done 2026-12-10. On phones a bar at the bottom ("31 changes" linking to the comparison, and "Copy clean text") appears once there is a result and the normal Copy button is out of view; hidden while typing in the messy-text box.
Priority: Medium
Review item 5. Change: once there is a result and the Copy button has scrolled out of view, a bar at the bottom with "Copy clean text" and the number of changes as a link to the comparison. Pause and theme buttons may move out of the top bar on phones.

### F-021 – Settings as one row on narrow screens
Done 2026-12-10. Up to 1180px wide the settings are one row ("Settings · 35 of 40 rules on · Change") that opens in place; the menu link "Settings" opens it too. On a phone the comparison now starts about 90px after the settings row instead of about 1,200px; the phone page went from about 3,800px to about 2,600px with the sample.
Priority: High
Review item 5. At phone width the settings block is about 1,200px tall between the result and the comparison, which starts 2.5 screens down; the same at laptop widths up to 1180px. Change: one folded row ("35 of 40 rules on · Change") that opens the settings. Open/closed of groups inside stays as F-012.

### F-020 – Calmer first view
Done 2026-12-09. The comparison, the log and their menu links are hidden until there is text; the selection hint is one quiet line that becomes a highlighted box only when there is a selection; on phones the colour key is folded behind "What the colours mean".
Priority: Medium
Review item 11. Before any text the page shows an empty comparison with legend, a dashed hint box that looks like a drop zone, and an empty log. Change: hide both until there is text (question in Proposed runs); the hint becomes one line and grows only when there is a selection; on phones the legend folds behind a small "?".

### F-019 – Copy feedback on the button
Done 2026-12-09. Copy and Copy log turn into "✓ Copied" for 1.6 s; the toast is only used for errors.
Priority: Medium
Review item 7. Copy only shows a toast at the bottom of the screen, which lands on top of text on phones. Change: the button shows "Copied ✓" for a moment; the toast is kept for errors. Same for Copy log.

### F-018 – Result line next to Copy
Done 2026-12-09. Under the clean-text heading: "31 things cleaned · see what changed" (link to the comparison) or "Nothing to clean. Your text was already tidy."; the clean box flashes briefly when a sample, a paste or a settings change gives a new result (not while typing).
Priority: Medium
Review item 6. The readable summary ("31 changes on 8 lines") is in the comparison header, off-screen on phones. Change: a line in the clean-text header with a link to the comparison, and an "already tidy" message for zero changes.

### F-017 – The main action follows the flow
Done 2026-12-09. While the box is empty a large "Paste text" button and "or try a sample" sit in it (taps elsewhere still reach the box, so long-press paste works on phones); Copy, Download and Clear are switched off until there is something to act on, and Copy is the highlighted button once there is a result.
Priority: High
Review item 1, confirmed: Copy, Download and Clear are never disabled. Change: while empty, Paste is the accent button and a large "Paste text · or try a sample" sits in the empty box; Copy/Download/Clear are off. With a result, the accent moves to Copy.

### F-016 – Type scale, corner sizes, touch targets
Done 2026-12-09. Type scale 12/13/15/17/20 plus headline (12 only for small uppercase labels and line numbers), radii 6/10/14/20/pill as CSS variables, controls 36px on desktop and 44px on touch screens.
Priority: Medium
Review item 12. The stylesheet uses about 20 font sizes and 12 corner radii; most interface text is 12.5–13.5px; buttons are 34–40px high. Change: one scale (12/13/15/17/20 plus the headline), secondary text at least 13px, radii 6/10/14/20/round, 44px controls on touch screens.

### F-015 – Contrast of the orange buttons in the light theme
Done 2026-12-09. Dark ink on orange in the light theme (Copy, active segment, active filter, switches, skip link): 3.0 → 6.1:1.
Priority: High
Review item 4, confirmed 2026-12-09: white on the light theme's orange (#e07b00) is 3.0:1. Change: dark text on orange in the light theme too (6.1:1), as in the dark theme.

### F-014 – More opaque glass where text lives
Done 2026-12-09. Panels 72% opaque in both themes, top bar 85%, blur 26px; secondary text a little stronger. Worst cases: group counts 3.5 → 6.2:1, inactive segment and filter chips 3.0 → 4.8:1; text under the top bar no longer shows through.
Priority: High
Review item 3. Panels are 52% opaque in the dark theme, so contrast changes as blobs drift: "Combined" 3.3:1, group counts 3.65:1 over the pink blob, filter chips about 3.9:1. Text scrolling under the top bar shows through as smeared text. Change: panels about 70% opaque, top bar and tooltip about 85%, stronger blur.

### F-013 – Readable text over the blobs, softer blobs
Done 2026-12-09. Blobs fade softly at the edge; a soft veil of the page colour behind the hero and footer; hero intro and footer in full ink. Measured worst case (blob right under the text): hero intro 1.4:1 → 5.2:1 dark, 2.8 → 5.8 light; footer 1.4 → 4.9 dark. Stripes kept, slightly fainter.
Priority: High
Review 2026-12-09 (docs/reviews/2026-12-09-design-review.md, item 2). The intro under the headline sits straight on the orange blob: contrast about 2.2:1 in the dark theme (needs 4.5:1); the footer over the teal blob goes down to about 1.7:1. The blobs are nearly hard-edged (blur 2px). Change: keep blobs away from or dimmer under text without a panel, or a soft scrim behind the hero and footer; much softer blobs. Diagonal stripes: question in Proposed runs.

### F-012 – Settings groups folded by default
Done 2026-12-01. Approved with the recommendation: always start folded, nothing remembered. The user (2026-12-01): "Gör så att alla inställningsflikar är ihopfällda som standard". Today all groups start open on wide screens and only the first one on phones. Change: all groups start folded on every screen size; the heading of each group still shows how many of its rules are on.

### F-011 – Publish on cleanup.trythis.one
Done 2026-12-01. The page is served on https://cleanup.trythis.one/ with a Let's Encrypt certificate and "Enforce HTTPS" on (ticked by the owner); checked in Chromium at desktop and phone size, http and the old github.io address end up on the https page. DNS record made by BadBagel47/trythis-infra (DNS only).
Status: changed 2026-11-30 (from trythis-infra; the owner's decision): this repo does **not** change DNS. The record `cleanup` → `badbagel47.github.io` (DNS only) is created from BadBagel47/trythis-infra (its F-009, file `dns/trythis.one.json`), and no project token gets DNS rights, so this repo needs no `CLOUDFLARE_API_TOKEN`. Left here: add the `CNAME` file first (so the GitHub Pages site claims the name before the DNS record exists), then remove this repo's own DNS workflow (`.github/workflows/dns.yml`, `dns/`, `tools/cloudflare-dns.py`; git history keeps them), and once trythis-infra reports the record live, tick "Enforce HTTPS" and check the page.
Done here 2026-11-30: this repo's own DNS workflow (`.github/workflows/dns.yml`, `dns/`, `tools/cloudflare-dns.py`) is removed. A last run of it, started by mistake on 2026-11-30 before the change was seen, stopped at the missing token; nothing was changed at Cloudflare. Left: the `CNAME` file (timing question in Proposed runs), then check the page and HTTPS.
Earlier status (2026-11-19): the secret `CLOUDFLARE_API_TOKEN` was missing; the DNS workflow was in place.
Priority: High
The user (2026-11-19): "Vi lägger den på cleanup.trythis.one".
- Agent: add a `CNAME` file containing `cleanup.trythis.one` to the repo root. With "Deploy from a branch" that is what sets the custom domain for GitHub Pages; https://badbagel47.github.io/cleanup/ then redirects to the new address. Update the publishing section in HANDOFF.md and the link in README.md.
- User, at the DNS provider of trythis.one: a CNAME record `cleanup` → `badbagel47.github.io`. If the provider is Cloudflare, the record must be "DNS only" (grey cloud), otherwise GitHub cannot issue the certificate. Then tick "Enforce HTTPS" in the repo's Pages settings once GitHub offers it (can take up to about an hour after DNS is in place).
- Recommended, not required: verify trythis.one for the GitHub account (Settings → Pages → Add a domain, a TXT record), so no other GitHub account can ever take over a subdomain of it.
- How DNS is edited (from network-kit's HANDOFF.md, read 2026-11-19): the owner's Cloudflare token is the GitHub secret `CLOUDFLARE_API_TOKEN`, the same token in every repo that needs it; since 2026-11-19 it may edit DNS records (Zone DNS Edit + Zone Read) on the account's zones, so agents add subdomains of trythis.one from a workflow, with the owner's yes per change. Zone Edit is deliberately not included. trythis.one lets only connections from Sweden through (proxied records); checks from outside use the secret header `x-trythis-country-bypass` (secret `TRYTHIS_COUNTRY_BYPASS`).
- Plan: a workflow here that creates the record `cleanup` → `badbagel47.github.io` when a small DNS file in the repo changes (create or update only, never delete), run after the owner's yes; then the `CNAME` file. The secret `CLOUDFLARE_API_TOKEN` turned out to be missing in this repo (2026-11-19).
- Order: the moment the `CNAME` file is in, the github.io address redirects to cleanup.trythis.one, so the page is unreachable until the DNS record works. Recommended order: the user adds the DNS record first and says so, then the agent pushes the `CNAME` file right away (the short gap where the record points at GitHub without a site is harmless, and verifying the domain removes even that risk).
- The agent cannot do the DNS record (outside GitHub) and has no tool for the Pages settings page, so "Enforce HTTPS" may need one click from the user.
- Checking: the session's network does not reach trythis.one (blocked by the network policy, checked 2026-11-19). The run asks the user to allow cleanup.trythis.one in the environment's network settings, or the user checks the page themselves.

### F-009 – Keep emoji by default
Done 2026-11-18. The user (2026-11-18): "Tillåt emojis som default". The "Emoji" rule becomes off by default; it can still be switched on. Checked on 2026-11-18: with the emoji rule off, every common emoji survives the other default rules (faces, skin tones, families, flags, keycaps, hearts) except four that "Fancy letters" turns into letters: ℹ️ Ⓜ️ 🅰️ 🅿️. Fix: "Fancy letters" leaves a letter alone when it is written as an emoji (followed by the emoji selector). Update the test for the defaults, add tests for emoji surviving a standard wash, record the decision in HANDOFF.md. Also: the space between an emoji and the punctuation after it ("great 👍 !") is removed by "Spaces before punctuation".

### D-010 – Own group for the rules that are off by default
Done 2026-11-18. The user (2026-11-18): "De som är av ska vara av. Men frågan är om de ska lyftas ut och läggas separat? Så att de som normalt sätt är av får en egen grupp?"
Proposal: a new group last in the settings holding the rules that are off by default: Everything outside basic ASCII, Accents, Remove all empty lines, Join broken lines, and (after F-009) Emoji. A short line under the group heading says they change real text and are off unless switched on. The other groups then contain only rules that are on by default. "Standard", "All on" and "All off" work as before. Approved with the recommendation: named "Stronger clean-up (off by default)", Emoji included. Visitors' stored settings now keep only what they changed themselves, so later changes of a default reach them too; an emoji choice stored by the first version is ignored.

### D-008 – Should the last four rules also be on by default?
Decided 2026-11-18 by the user: no, they stay off ("De som är av ska vara av"). The four: Everything outside basic ASCII, Accents, Remove all empty lines, Join broken lines. Follow-up: D-010.

### F-006 – Publishing
Done 2026-11-18. GitHub Pages from `main` is on; https://badbagel47.github.io/cleanup/ shows the page, checked in Chromium at desktop and phone size (fonts load, no errors, sample, marks and tooltips work).

### F-001 – Page in the glass theme
Done 2026-11-18. Single page, no build step, look taken from the user's page "Glaseffekt – exempel": drifting colour blobs behind frosted glass panels, pill top bar, Bricolage Grotesque and JetBrains Mono served from the repo. Light and dark variant (follows the device, can be switched), button to pause the background motion, motion off for visitors who asked their device for reduced motion. Web basics from WEB.md are in from the start. Works on a phone-sized screen and with keyboard only.

### F-002 – Cleaning rules with a setting for each
Done 2026-11-18. 40 rules in seven groups (spaces and tabs, lines, invisible characters, letters, typography, markup and links, symbols and leftovers), each with its own switch, a short explanation and a counter showing how many changes it made in the current text. "Standard", "All on" and "All off" buttons. All rules are on by default except four (D-008). Includes the user's additions: repeated (double) spaces, spaces at line ends, spaces before punctuation, spaces inside brackets.

### F-003 – Before/after comparison with line numbers
Done 2026-11-18. Side by side (lines paired so both sides stay aligned) or combined, both with line numbers. Cleaned parts are marked in the before view and what they became in the after view; invisible characters are drawn as labelled stand-ins. Changed lines are marked in the margin, "Changed lines only" hides the rest. Line and character counters under both text boxes, number of changes in the heading. Long texts are shown a part at a time.

### F-004 – Change log
Done 2026-11-18. Every change with line and column, what it was, what it became and the rule. Filter per rule with totals, click an entry to jump to the place in the before/after view, copy or download the log.

### F-005 – Selection marks and character details
Done 2026-11-18. Selecting text in the messy box, the clean box or the before/after view marks every cleaned place in that stretch in the before view, dims the rest and says what was found. Pointing at a mark (tap on a phone, Tab and arrow keys on a keyboard) shows the character's name, code point and type, what it became, the rule that flagged it and where it is.

### F-007 – Remember settings between visits
Done 2026-11-18. The switches, the chosen layout and the theme are stored in the visitor's own browser, never the text. A note on the page says so and "Forget my settings" removes them.
