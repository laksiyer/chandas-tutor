# PROJECT_STATUS.md — छन्दोदीपिका

**Checkpoint:** 2026-12-15 | Latest prepared release: **v0.8.3** (mātrā study and example atlas, teacher-review draft). Deployment/working-tree version is not verified. Read AGENTS.md, README.md and REVIEW.md before resuming.

## Current implementation
- Static site: `index.html`, `verses.js` (49-entry classical library), `labs.js`, `identify.js`, `vedic-atlas.js`, `vedic-atlas.css`.
- `pingala/index.html`, `chapter3.js`, `chapter4.js`, `vedic-examples.js`, `vrati-references.js`.
- Main site: 13 teaching sections, 17 composition choices, standalone classical metre analyser (limited), practice, mathematical demonstrations, collapsible dedication, Vedic atlas and link to Piṅgala.
- Piṅgala study sequence: chapters 1–4 = 15 + 16 + 66 + 53 = 150 sūtras. Study, visual recall, sequential recall, स्मरणोपायः (opening gaṇas), numerical matrix, Vedic examples and mātrā illustrations. Chapters 5–8 pending. The primary Vedic sequence ends at 4.7; 4.8 अथ लौकिकम् transitions to classical prosody.
- Atlas: 68 shared example records (53 from Ch 3 plus 15 from Ch 4; not all fully verified). Mantras visible initially; family and text search; Halāyudha-inspired 8-row matrix. Ch 3 has records across 60/66 sūtras, all metre definitions 3.8–3.60 covered at least provisionally. Fifteen long classes from 48 to 104 syllables now have accented example cards; 8 of the 10 newly added examples have unresolved written vs nominal counts. Full source readings separately accessible; all new records flagged for review.
- v0.8.1 local embedded Chromium checks passed for atlas, filters, source expansion, Chapter 4 and recall at 390px. Deployed website not checked.

## Resume here (recommended order; user can change priorities)
1. Review Vedic atlas: all long metre classes have example cards; resolve unclear references, pāda divisions, metrical restorations and the 8 new written-count mismatches listed in REVIEW.md, especially atidhṛti. Reconcile Anukramaṇī labels with commentary, not by forcing matches. Preserve teacher-review notes. Review Chapter 3 examples already flagged (वाराही, शङ्कुमती, pāda sandhi/restorations, 3.45 unaccented quotation; RV 2.22.3 long-metre classification disagreement). Add Chapter 2's source examples and source-specific classifications if useful.
2. Strengthen Chapter 4's classical portion: full examples of आर्या/गीति/उपगीति/उद्गीति/आर्यागीति and other mātrā families (व्रतिमङ्गला pp. 53–82); verify every sūtra, internal group restriction, yati and counts. The current diagrams are introductory.
3. Proceed through Chapters 5–8 in order, using a complete source edition for the latter chapters (the mounted 1968 PDF actually has 286 pages; the earlier preview stopped in Chapter 6). Preserve sūtra memorization, figures and commentarial mnemonics. The capstone is figure-first presentation of all mathematical algorithms, distinguishing Piṅgala, Halāyudha, Kedāra and modern interpretation. Goal: learn all eight chapters by heart.
4. Improve classical analyser: full śloka/vipulā and mātrā validation, more metres including ardhasama/viṣama, automatic pāda separation, special weight rules, yati, script support, independent comparison. Add real audio and persistent learning progress later.
5. Gradually enrich पद्यसङ्ग्रहः from Nītiśataka and other checked texts. No need to rush anthology expansion. Keep Sanskrit-first design and teacher feedback central.

## Source materials to recover in a new chat
- Latest working repository ZIP or current repository checkout (v0.8.1 is baseline, not necessarily newest deployed).
- Original `Chandas.pptx` teaching slide deck.
- `Chandas Shastram Of Maharshi Pingal Edited With Vrati Mangala Vritti By Medha Vratacharya, 1968 (Partly Damaged) - Bhagavan Dev Acharya, Haryana.pdf` (286 scanned PDF pages; earlier preview showed 150); Archive URL in AGENTS.md. It is not bundled into the website. Keep a local research copy; upload relevant pages when necessary. Do not publish the scan without checking rights.
- See README/REVIEW for digital witnesses, variants, previous tests and full version history.

## New-chat handoff prompt
“Continue छन्दोदीपिका / पिङ्गलचित्रदीपिका from the attached repository. Read AGENTS.md, PROJECT_STATUS.md, README.md and REVIEW.md, inspect current files, and resume the next unfinished item. Preserve all existing teaching tools and editorial caveats. Verify Sanskrit source readings and accents before changing them.”

## v0.8.2 checkpoint
- New shared `matra-data.js`, `matra-study.js`, `matra-study.css`, `matra.html`, linked from lesson 4 (मात्रा) and Chapter 4 सरलार्थः. Whole verses, ordinary laghu/guru and numbered mātrā units, grouping, source index, family/search filter and preliminary Āryā-family analyser.
- 32 full verse records: 21 transcriptions from Vratimaṅgalā (some marked for review), ten supplementary Kedāra definition verses and one Viṣṇuṣaṭpadī example. 34 of the 40 sūtras 4.14–53 have at least a related full example; all 40 have original printed-page links. Related example is not proof of every rule. Not all examples from the source have been transcribed.
- Corrected Āryāgīti from erroneous 34+34 to 32+32. Distinguish Vratimaṅgalā's eight groups and Kedāra's seven + two final gurus. Corrected cūlikā explanation to 27L+G and 29L+G.
- NEXT: Finish all outstanding Vratimaṅgalā examples, audit every source transcription against pp. 54–82 and all reported count/gaṇa discrepancies; add explicit yati and word-boundary checks, detailed Vaitālīya and Mātrāsamaka positional rules. Use full examples from the Vikramārkacaritam collection after its text is available; live URL inaccessible in this session. Add Mūka's or other intended Āryāśataka once edition selected and metrical checks done. Do not confuse different texts bearing that title. Then resume Chapter 5.
- Actual supplied PDF is 286 pages (later mathematical material present); earlier statement about truncation in Chapter 6 arose from 150-page preview.

## v0.8.3 typography patch
Mātrā reader uses the main site font stack, 20px desktop / 17px mobile base size, 1.7em verses, and enlarged syllable tiles. Shared CSS also applies in Piṅgala. No verse data or scansion rules changed.
