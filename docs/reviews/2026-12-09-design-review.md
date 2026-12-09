# Design review, 2026-12-09

Independent review of the live page (https://cleanup.trythis.one/) by a separate agent working from screenshots, the code and its own browser tests (desktop 1440×900 and phone 390×844, both themes), without the main agent's conclusions. Contrast was measured against the actual rendered background, blobs included; the blobs drift, so the figures are snapshots. Two findings were re-checked by the main agent (Copy/Download/Clear are never disabled; white on the light-theme orange is 3.0:1). The resulting backlog items are F-013 to F-025.

## Findings, in priority order

1. **The main action does not follow the flow.** While empty, the only accent button is Copy, which has nothing to copy; Paste is one of three equal grey buttons. → F-017
2. **Text straight on the blobs is hard to read.** Intro under the headline: median 2.2:1 (dark), 4.5 (light); phone headline 3.1:1; footer over the teal blob down to 1.7:1. Blobs are nearly hard-edged (blur 2px). → F-013
3. **Glass is too transparent where text lives.** Panels 52% opaque (dark): "Combined" 3.3:1, group counts 3.65:1 over the pink blob, "35 of 40 on" 4.8:1, filter chips about 3.9:1; text scrolling under the top bar shows through. → F-014
4. **Light-theme orange buttons fail contrast.** White on #e07b00 is 3.0:1. → F-015
5. **Phones: settings sit between result and comparison.** At 390px the page is about 3,800px tall; settings take about 1,235px and the comparison starts 2.5 screens down. Same at widths up to 1180px. → F-021, F-022
6. **No result statement near Copy.** The readable "31 changes on 8 lines" is in the comparison header, off-screen on phones. → F-018
7. **Copy feedback is a toast at the bottom,** which lands on top of text on phones; the button stays "Copy". → F-019
8. **The After column and row tints are busy.** About 15 red removal markers on the clean side of the sample; with a real document nearly every row is tinted, so the tint carries no information and lowers mark contrast (chip edges about 2.6:1 dark). → F-024
9. **Marks are small to read and tap on phones.** Chip labels about 9px; tap areas about 32×15px, single characters 15×15px; unchanged line numbers 3.5–3.9:1 in the light theme. → F-023
10. **Log rows lack context.** "Was"/"Became" show a lone 1-character chip; columns spread across about 950px. → F-025
11. **Chrome before the comparison.** Empty comparison, legend, a dashed hint box that looks like a drop zone and an empty log before any text; about 250px of header, legend and hint before the first line on phones. → F-020
12. **No consistent system.** About 20 font sizes and 12 corner radii; most interface text 12.5–13.5px; controls 34–40px high. → F-016

## Already excellent (keep)

- Labelled stand-ins for invisible characters (BOM, ZWSP, SHY, RLO/PDF).
- Tooltip content and layout: kind, glyph, Unicode name, code point, what it becomes, rule, position; it also places well on phones.
- Selection inspector ("2 places cleaned — Zero-width characters ×1, Soft hyphens ×1") with the rest dimmed.
- Per-rule counts next to each switch and the n/n counts per group.
- Rule descriptions: plain, with examples, honest about exceptions.
- Bricolage Grotesque and JetBrains Mono, and the headline.
- Privacy line next to the settings and "Forget my settings".
- Pause-motion button, reduced-motion handling, keyboard-only focus ring, 16px text boxes on phones, combined view as the phone default.
- Pink/teal rather than red/green for removed/added.

Not covered: screen readers and real phones (Chromium emulation only).
