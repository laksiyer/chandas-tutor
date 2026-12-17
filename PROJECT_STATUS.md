# PROJECT_STATUS.md — छन्दोदीपिका

**Checkpoint:** 2026-12-16 | Latest prepared release: **v0.9.1** (traditional notation correction; Chapter 5 working edition). Deployment/working-tree version is not verified. Read AGENTS.md, README.md and REVIEW.md before resuming.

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

## v0.8.4 — Vavilla literary supplement (2026-12-16)
- Source: user-supplied proofread 1944 Vavilla विक्रमार्कचरित्रम् OCR. वृत्तरत्नाकरः, व्रतिमङ्गला and आर्याशतकम् remain principal references; this is supplementary. 345 verse records screened for Āryā-family core. All 25 Gīti and 5 Āryā occurrences extracted. 25 + 4 pass basic counts and gaṇa structure with permitted half-final guru; v-276 fails. v-149 has unresolved sixth-group word boundary; excluded from teaching bank. Variants v-162/v-052 and v-220/v-078 kept together. v-049/v-313 (Viyoginī) also have Vaitālīya cadence, v-291 (Puṣpitāgrā) also Aupacchandasika cadence; v-207 labelled Aupacchandasika passes. 30 unique added examples: 23 Gīti, 3 Āryā, 2 Vaitālīya, 2 Aupacchandasika. 62 shared mātrā examples total; 79 main anthology entries. Original readings/footnotes in VIKRAMA_METRE_AUDIT.md and audit tab. No emendations adopted. Basic group/cadence verification is not full yati/word-boundary or textual certification. Full rare metre screening and full Vratimaṅgalā transcription outstanding.
- Next: finish primary-source transcription, yati checks (especially v-149) and Āryāśataka examples; then chapter 5. Preserve shared database, source distinctions and large Sanskrit fonts.

Testing: independent Python phoneme-stream scan and existing JavaScript scanner agree on all 30 requested occurrences (including the irregular v-276). All 345 records also screened for three cadence signatures, yielding only the four listed matches. Local Chromium with embedded repository assets: 62 mātrā cards, source filter 30, Gīti filter 23, audit 34, classification exercise reveal/next, main anthology 79 and shared Piṅgala rendering passed; no page errors; one example checked at 390px with zero horizontal overflow. Direct local HTTP access blocked; deployed GitHub Pages not tested.


## v0.9.0 — Chapter 5 working edition
44 draft sūtra records added to study, visual recall and sequential recall (194 records across five chapters). All Chapter 5 readings, explanations, diagrams and page anchors require full Vratimaṅgalā collation; see CHAPTER5_REVIEW.md. Two supplementary Vavilla verse cards; no complete traditional example transcription yet. Next: verify Chapter 5 and add source verses, then Chapters 6–8.

## v0.9.1 — Traditional notation
Teacher feedback: use `।` for laghu and `ऽ` for guru in accordance with वृत्तरत्नाकरः 1.9. Shared notation helper introduced and all current rendering paths updated; preserve these signs in future chapters. No metrical algorithms or verse data changed. Next: Chapter 5 collation and Chapters 6–8 as previously planned.

Local Chromium checks (embedded repository assets): all 13 main lessons, weight/mātrā/gaṇa practice modes, analyser renderer, Piṅgala Chapters 1–5 and recall, and all mātrā tabs rendered with no page errors. JS syntax checks passed. Byte comparisons confirm all verse data, chapter data, labs.js and identify.js unchanged from v0.9.0. Live GitHub Pages not tested.
