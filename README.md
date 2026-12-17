# छन्दोदीपिका | Chandas Tutor 0.6.5

A small offline-first teaching site. Open `index.html` directly in a browser, or publish this folder as a GitHub Pages repository. No build, dependencies, account, or internet connection is required for the lessons. Textual-reference links are external. The site is not yet published.

## Scope
Based on slides 8–17, 19–20 and 26 of Chandas.pptx; not a full conversion of all 80 slides. First lessons cover akṣara, pāda, laghu/guru, mātrā, yati, varṇa-gaṇas, and Indravajrā/Upendravajrā, plus three short randomized exercises and a full-pāda marking exercise. English explanations can be hidden. Teacher mode enlarges text; browser fullscreen is optional. The audio is an illustrative synthetic beat, not a recitation or a prescribed tune. No automatic scanner, transliteration, or advanced metre recognition yet.

## Reference
Kedārabhaṭṭa, Vṛttaratnākara, chapter 1 (especially 1.4, 1.7–12), and chapter 3 for the two definitions. Online reading: https://sa.wikisource.org/wiki/वृत्तरत्नाकरः/अध्यायः_१ and https://sa.wikisource.org/wiki/वृत्तरत्नाकरः/अध्यायः_३ . Numbering and readings can differ between editions. See REVIEW.md.

The site uses locally installed Krishna Sanskrit, Noto Serif Devanagari, Nirmala UI or Mangal if available. No font files are bundled. It has an ivory background, charcoal text, oxblood accent and muted ochre rules, with no gradients or external scripts.

## Version 0.2
Laghu uses muted forest green; guru uses oxblood maroon. A monochrome toggle preserves the weight symbols. Five interactive rule comparisons, one/two-mātrā bars, a full-pāda exercise with feedback, and a lesson-position indicator are included. The on-site Sources & acknowledgements section credits the teaching slides and Sanskrit Wikisource contributors; GRETIL catalogue credits are listed as further reading, not imported content. No third-party site code, imagery or recordings are used. Browser interaction tests used the HTML loaded in Chromium; direct file navigation is restricted in the test environment. Mobile layout checked at 390px.

## Version 0.3

Sanskrit-first UI; English is hidden by default and can be enabled from the header. Font-size controls, clearer SVG weight signs with ल/गु labels, and a searchable 49-entry पद्यसङ्ग्रहः with progressive reveal, gaṇa grouping, pāda selection, and illustrative timed highlighting. Full-pāda practice uses a larger pool of examples passing the ordinary pattern/count check. `verses.js` stores the new corpus separately for future review. Keep it beside `index.html`. See REVIEW.md for provisional readings and limitations. To publish, copy the four files to your repository root, commit, and push. No build required.

## Version 0.4

Implements the teacher's review: original-source definition of अक्षरम् followed by simple Sanskrit, visual laghu/guru cards, numbered mātrā cells (one for laghu and two for guru), a primary आदिमध्यावसानेषु mnemonic diagram, gaṇa names directly below their groups, and two-stage pāda exercises. The verse library is ordered by syllables per pāda, grouped by the traditional class names, with counts in parentheses after the individual metre names. Mātrā metres have their own section. The English toggle remains optional and colour can be disabled.

The practice pool uses distinct pādas from the existing verse collection; examples with unresolved readings are excluded, with exceptions for a note concerning the verse number alone and a previously source-corrected reading. For अनुष्टुप्, only the syllable count is checked here, not its full pathyā/vipulā rules. The exercise checks laghu/guru and then three-syllable varṇa-gaṇas, not the metre identity or all classical special rules. Optional final light/heavy is accepted in this exercise. Practice is not persisted between browser sessions. No external code, fonts or recordings were imported. The audio remains illustrative. The primary class list follows the Vṛttaratnākara chapter 1 and slide 61.

New source acknowledgements: ऋग्वेदप्रातिशाख्यम् 18.17 (first half), via https://vishvasa.github.io/sanskrit/shixA/granthAH/Rg-vedaH/prAtishAkhyam/ ; gaṇa mnemonic from the commentary on Piṅgala's text, via https://sa.wikisource.org/wiki/पिङ्गलछन्दःसूत्रम्/प्रथमोऽध्यायः .

## Acknowledgement (0.4.1)

Dr. Sowmya Krishnapur was my first teacher of Sanskrit prosody. Her Chandas course at Vyoma Samskrta Pathasala inspired me to create this interactive learning resource. I offer her my sincere gratitude.

Course: [Chandas – Popular Sanskrit meters explained in simple Sanskrit](https://www.sanskritfromhome.org/course-details/chandas-7242). Acknowledged as personal teaching inspiration, not a claim of endorsement or reuse of course materials.

## Version 0.5 — composition and mathematics

Copy all five files (`index.html`, `verses.js`, `labs.js`, `README.md`, `REVIEW.md`) to the existing repository root. No build or network calls are necessary for the interactive lessons. Keep the teacher acknowledgement from 0.4.1.

- New side-by-side consonant-cluster illustrations: कृषः / कृष्णः, कूजति / कूजन्तम्. A consonant cluster at the start of an akṣara does not alone make that akṣara guru.
- पद्यरचना: four editable Devanagari pādas with live syllable count and ordinary weights, plus the common pathyā cadence at positions 5–7 (L-G-G in odd pādas, L-G-L in even pādas). This is a beginner's composition guide, not full śloka validation. Apply sandhi yourself; the final syllable can change as you type. Copy your draft before leaving the site; drafts are not persisted.
- छन्दोगणितम्: stepped prastāra, naṣṭa and uddiṣṭa demonstrations (1–8 syllables), and an interactive meru (0–8 syllables). Rank is one-based with all gurus first and the leftmost syllable changing first. The modern binary interpretation is a teaching comparison, not a claim that the modern notation appears in the original text. Source: teaching slides 68–78; compare Vṛttaratnākara chapter 6 at https://www.transliteral.org/pages/z110915110220/view (TransLiteral Foundations, linked on site). Adhvayoga and the detailed historical methods of counting are deferred.

### Growing the verse collection

`verses.js` remains the single corpus source. Add one record per verse with `m` (specific metre), `n` (syllables per pāda, or 0 for mātrā metres), `src` (work, chapter/verse or edition), `p` (four explicitly segmented pādas), and `slide` if applicable. Preserve any editorial notes using the existing convention. Verify readings against an edition, then check the metre; a pattern match alone does not verify the text. Do not assign unidentified verses a guessed source. Do not remove earlier records or acknowledgements. The existing library and exercises draw from this corpus. Future additions should have stable IDs and explicit verification provenance.

### External engines to evaluate (not incorporated)

- Skrutable / skrutable-js: https://skrutable.info/ — browser-side implementation; npm lists CC-BY-SA-4.0 for skrutable-js, so review the actual package license and attribution/share-alike scope before integration. Acknowledge Tyler Neill and the JavaScript contributors.
- Vidyut Chandas (Ambuda): https://github.com/ambuda-org/vidyut/tree/main/vidyut-chandas — MIT project; experimental Rust classifier. Evaluate browser/WASM feasibility and accuracy.
- Chandojñānam / chanda: https://github.com/hrishikeshrt/chanda — Python; broad metre coverage, exact and fuzzy matching; verify library and data licenses separately.
- Sanskrit Chandas: https://github.com/sanskrit/chandas — Python classifier, earlier work of the Sanskrit programmers community.

Use independent engine results as a cross-check, compare against verified examples, and disclose differences. No external source code or data imported into 0.5.

## Version 0.5.1 — पद्यरचना

- श्लोकः (अनुष्टुप्) is the default composition template. The common cadence is a guide rather than the name of the metre. The helper also checks the ordinary restrictions on syllables 2–3 and the even-pāda opening gaṇa. Deviations from the common odd-pāda cadence are flagged for further vipulā review, not automatically rejected.
- Optional composition templates: उपजातिः (11 syllables, first position variable; the completed verse is checked for a mixture of Indravajrā and Upendravajrā) and भुजङ्गप्रयातम् (12 syllables, four ya-gaṇas).
- Each mode has a worked example and a separate in-memory draft. Drafts are not retained after reload. Apply sandhi yourself.
- For śloka rules see A. A. Macdonell, [Metre in Classical Sanskrit](https://ancient-buddhist-texts.net/Textual-Studies/Prosody-Articles/Macdonell-Sanskrit.htm). Metre definitions are from the Vṛttaratnākara tradition and the original teaching slides. No external code imported.

## Version 0.6 — feedback release

Copy all six files (`index.html`, `verses.js`, `labs.js`, `identify.js`, `README.md`, `REVIEW.md`) to the repository root. No build required. The new छन्दोविश्लेषणम् page is a local, original matcher against the common patterns already in the teaching database. Paste Devanagari with one pāda per line, or separate each pāda with a danda or vertical bar; split the usual two half-verse lines manually. Enter up to four pādas. A partial input can suggest pāda patterns, not a whole-verse identity. No automatic sandhi or segmentation of half-verses, no server or external analysis calls.

The matcher compares ordinary syllable weights against 15 fixed varṇa patterns, checks mixed Indravajrā/Upendravajrā upajāti, and reports eight-syllable śloka candidates with qualified cadence feedback. Āryā-family results are **mātrā-count candidates only**, not full jāti validation. Optional final guru is tested both ways. The displayed weight/gaṇa and numbered mātrā diagrams can be inspected separately. Yati, special optional clusters, vipulā, all mātrā-gaṇa constraints, and metres outside the database are not validated. The linked Skrutable and Chandojñānam tools offer broader analysis; their developers are acknowledged and no code is imported. The लघु–गुरु lesson now illustrates वक्रता and क्रियते explicitly, explaining why the cluster affects the preceding short vowel. All previous composition, practice, mathematics, and anthology sections and the teacher acknowledgement are preserved.

Future capstone: a visual edition of Piṅgala's छन्दःसूत्रम् in the spirit of an illustrated Euclid. Distinguish each original sūtra from traditional commentary and modern visual interpretation; include animated prastāra, naṣṭa, uddiṣṭa, combinatorial counts, and the remaining traditional procedures. This is intentionally deferred until after teacher/student feedback.

## Version 0.6.1 — गुरुस्मरणम्

A separate, visible Sanskrit-first tribute to all four teachers, linked from the header.

- **शारदामहोदया** — यस्याः पाठनं विना काव्यस्य **क**कारोऽपि मया न ज्ञायेत।
- **[रामण्णवर्याः](https://ctiks.iitb.ac.in/people/k-ramasubramanian)** — येषां प्रेरणया काव्यस्य **आ**स्वादनकला मया अधिगता।
- **नरेशमहोदयः** — यस्य प्रोत्साहनेन **वा**ङ्मयस्य वैपुल्यम् अनुभवामि।
- **[सौम्या कृष्णपुर् महोदया](https://www.sanskritfromhome.org/course-details/chandas-7242)** — **य**या छन्दसां जगति मम प्रवेशः सुकरः कृतः।

एतान् सर्वान् गुरून् सादरं प्रणमामि। इयं छन्दोदीपिका तेषां चरणेषु सादरं समर्पिता।

The earlier Vyoma course acknowledgement is retained in substance. These personal acknowledgements do not imply endorsement. All lesson, corpus, composition and analyser code remains unchanged.

## Version 0.6.2

गुरुस्मरणम् is a collapsible section, closed by default. The header link opens it and navigates to it. All dedication text and teacher links are preserved. No lesson or analysis logic changed.

## Version 0.6.3 — Vedic introduction and external references

A new वैदिकच्छन्दांसि introductory lesson presents the seven standard Vedic stanza shapes with expandable pāda diagrams, and a counted example of Ṛgveda 1.1.1 (accented text consulted at https://vedshala.org/rigveda/1/1/1). These are syllable boxes, not mātrās. They describe common shapes, not all variants. Full Vedic scansion is a separate future task: study Piṅgala and the Ṛgvedaprātiśākhya, classify attested variants, preserve svara and source readings, and distinguish metrical reconstruction from saṃhitā and pada recitations. The existing classical analyser remains unchanged.

The live Chandojñānam link is replaced by Shreevatsa R's Sanskrit metres (https://sanskritmetres.appspot.com/), whose repository https://github.com/shreevatsa/sanskrit is GPL-2.0. The Chandojñānam research repository and credit are retained. Skrutable remains linked. No third-party code imported. Review licensing before any future reuse.

Illustrated Piṅgala remains a major project, including Vedic chapters rather than only the mathematics. Expand the verse anthology incrementally from Nītiśataka and other verified texts.

## Version 0.6.4 — Vedic metre distinction

The Vedic introduction now explicitly distinguishes basic classification by pāda and syllable counts from classical fixed laghu–guru and gaṇa patterns. No complete laghu–guru pattern is needed for basic classification; Vedic cadence and rhythm nevertheless have quantitative constraints. See A. A. Macdonell, [Vedic metre](https://ancient-buddhist-texts.net/Textual-Studies/Prosody-Articles/Macdonell-Vedic.htm), and [Jamison and Brereton, Metrics](https://vishvasa.github.io/vedAH_Rk/shAkalam/saMhitA/meta/articles/jamison_brereton/intro/07_Language_and_Poetics/E_Metrics/). No analyser or verse data changed.

## Version 0.6.5 — पद्यरचना expanded

The composition workshop now supports 17 choices: śloka, upajāti and the 15 fixed-pattern metres already in the library. Select a metre in the dropdown grouped by syllables per pāda. Each has an example, live syllable counts and weight feedback, independent in-session drafts, and existing source definitions. Yati positions are displayed where recorded in the library but not validated. Āryā-family and other mātrā metres require a separate composition engine.

**Next major undertaking: पिङ्गलचित्रदीपिका.** Develop a figure-first, Sanskrit-first treatment of Piṅgala's Chandaḥsūtra, with original sūtras and Halāyudha's commentary separately accessible; identify the source of each algorithm, distinguish historical content from modern mathematical interpretations, include Vedic metres, and retain the current classical/ Vedic distinction. Begin with visual prastāra, naṣṭa and uddiṣṭa, then the remaining pratyayas and the other chapters. Expand the anthology gradually from Nītiśataka rather than importing unreviewed text.

## Version 0.7.0 — पिङ्गलचित्रदीपिका

Extract the complete release at the repository root, preserving the `pingala/` folder. The main site links to `pingala/index.html`; the Vedic lesson links directly to Chapter 3, and the Piṅgala page links back to the main site. No build or server-side code required.

The Sanskrit-first illustrated study section contains 97 sūtras in the primary sequence (15 + 16 + 66), with visual study, figure-to-sūtra recall, sequential recall, the Chapter 1 स्मरणोपायः from Vratimaṅgalā, Chapter 2 numerical matrix, and Chapter 3 pāda-pattern comparison. Each Vedic cell denotes one syllable, not a laghu/guru or mātrā. Primary reading sequence follows the Kāvyamālā-based digital text by Ānandajoti Bhikkhu; Wikisource alternatives and three additional Chapter 3 sūtras are separately labelled. See the source and variant panel within the Piṅgala page. Explanations and diagrams are pedagogical interpretations, not a critical edition. Full printed-edition collation, full commentaries, audio, persistent review progress, and chapters 4–8 remain outstanding. The existing 13 lessons and their data/analysis scripts are retained.

## Version 0.7.1 — वैदिकमन्त्रोदाहरणानि

Chapter 3 now includes 20 distinct accented Ṛgvedic examples (19 complete verses and one pāda excerpt), displayed in 27 placements under सरलार्थः. Choose मन्त्रः, अक्षरगणना or स्वयं गणयतु; use the example selector to jump to a relevant sūtra. Each numbered cell contains one written vowel-bearing group, including its transmitted accent marks. Colours distinguish pādas, not syllable weight. The cells are an orthographic counting aid, not a phonetic segmentation, padapāṭha or instruction to pause during recitation. The received mantra and any proposed metrical expansion are separate (e.g. Sāvitrī, 7+8+8 versus 8+8+8). The main Vedic introduction also uses the checked accented RV 1.1.1 example.

Text source: [Sanskrit Documents, Ṛgveda](https://sanskritdocuments.org/doc_veda/r01.html), with gratitude to its digitization contributors. Metrical examples and classification consulted: Madhavi R. Narsalay, [Chandas as Vedanga](https://ebooks.tirumala.org/downloads/chandas_as_vedanga.pdf), TTD, 2019. Individual source links are included in the cards. The disputed Vārāhī example is not presented as a verified pattern match; the Śaṅkumatī example also has an explicit count caveat. No claim of exhaustive coverage or critical-edition collation. The classical analyser and composition scripts are unchanged.


## v0.7.2 — व्रतिमङ्गला source pass
- Source: Muni Medhāvratācārya, व्रतिमङ्गला, 1968, printed pp. 23–45 (PDF pp. 27–49), user-supplied scan; https://archive.org/details/ajMG_chandas-shastram-of-maharshi-pingal-edited-with-vrati-mangala-vritti-by-medha-vr.
- Four accented examples added: RV 4.9.1 (वाराही, traditional attribution but written 6+10+8; division unresolved), TA 3.11.20 (6+9+8, commentary's metrical व्यूहः separately shown), RV 1.175.1 (न्यङ्कुसारिणी, 7+12+7+8, restored 8+12+8+8), TS 4.1.8 (शङ्कुमती, commentary acknowledges extra syllable, actual 6+6+7+5).
- 48 sūtra-level reference notes, not a completed transcription; references needing exact identification explicitly flagged. Printed page links are based on Archive scan offset. No full scan or modern commentary reproduced.
- Accent text from linked digital witnesses; manually divided for counting; no alteration to transmitted text. The existing 20 examples remain otherwise unchanged. Independent Anukramaṇī verification and printed text collation remain outstanding.


## v0.7.3 — Chapter 3 example coverage (teacher review)
- 53 example records covering 60 of 66 sūtras; all 53 definitions 3.8–3.60 now have a card, including 3.45 with the unaccented commentary quotation only. Other sūtras concern ambiguity and traditional associations.
- Source: user-supplied Vratimangala printed pp. 24–44 and linked Sanskrit Documents accented Rigveda; AV 6.1.1 from Poorvam, TB 3.11.6 from yajurveda.sanatana.in; RV 8.63.1 from Narsalay p. 71.
- 17 new examples explicitly flagged for editorial review (written count differs from target or pāda-sandhi/reference issue); 3.45 lacks accents. No full independent Anukramani or printed accented recension collation; do not treat this as a critical edition.
- Corrected RV references 10.126.1 (3.31), 4.10.6 (3.46), 10.172.3–4 (3.43 in digital numbering).


## v0.8.0 — Vedic atlas and Chapter 4
- Main वैदिकच्छन्दांसि lesson includes a searchable वैदिकच्छन्दोमञ्जूषा (all 53 Chapter 3 records and 5 additional Chapter 4 examples visible initially). Family selectors and the 8-row numerical table from Chapter 2 filter the same shared data, without hiding individual mantras.
- 15 extended Vedic metre classes (48–104 syllables) with reference leads from Vrati-mangala, printed pp. 46–51. Some small-print references remain provisional.
- Chapter 4: 53 sūtras transcribed provisionally from the supplied 1968 Vrati-mangala, pp. 46–82; study, visual recall and order recall; the seven opening rules finish the Vedic section. The rest introduces classical mātrā metrics.
- The 30/27 mātrā Āryā bands show the shortened sixth group in the latter half; figures are teaching aids, not a complete validation engine.
- Additional accented witnesses: Vedshala (RV 1.106.1, 2.22.1, 2.22.3, 10.133.1), Vedic Heritage Portal (RV 4.1.2); cite each record.
- The scanned source book is not bundled. Archive source links remain.

## v0.8.1 — Long Vedic metre examples
- All 15 long classes (जगती to उत्कृतिः, 48–104) have an illustrated example record, adding 10 to the previous 58 atlas records (68 total). Each example is visible in the atlas; the same records are used by Piṅgala chapter 4. Staircase links jump to the corresponding example.
- New examples follow the 1968 व्रतिमङ्गला, printed pp. 46–50, using accented witnesses from Sanskrit Documents (RV 1.136.2, 1.133.6, 1.127.6), Vishvasa (VS 28.19, TA 10, TB 2.6.11 and 2.6.14), Vaidhika Dharma (TA 4), Stotrams (TB 3.6.14), and Dharmartha (VS 21.43). Individual links and full source readings are in the cards. Corrected the VS reference from 28.16 to 28.19. Anuvāka numbering in TA differs across editions.
- The quoted portion of a longer ritual formula is labelled; the complete digital witness can be expanded separately. The divisions are editorial; counts are written-vowel counts, not definitive metrical restorations. No invented accents or forced restoration. All ten records remain marked for teacher review; eight have written counts different from the traditional total.

## v0.8.2 — मात्राछन्दोमञ्जूषा (teacher-review draft)
New shared study module, full example browser and basic Āryā-family scanner. 32 records (21 Vratimaṅgalā page-linked working transcriptions, 10 Kedāra supplementary definition verses, 1 Viṣṇuṣaṭpadī). 34/40 of 4.14–53 have related whole-verse records; all 40 have page leads. Remaining source examples, textual collation, full yati/word-boundary and non-Āryā positional validation remain unfinished. The displayed total is computed, not forced. Source readings with count mismatch or unclear text are provisional; do not treat as a critical edition. No scans bundled; check publication rights for modern commentary examples before public distribution. Kedāra text witness: https://sa.wikisource.org/wiki/वृत्तरत्नाकरः/अध्यायः_२ (ancient text; digital source credited). Āryāgīti corrected to 32+32, not 34+34. Cūlikā interpretation corrected per printed p. 81. User's Vikramārkacaritam live link did not load; no verses attributed to it. Āryāśataka source links provided; no verses imported yet. Actual mounted source PDF has 286 pages.

## Version 0.8.3
Typography-only patch: restore the main reader’s larger Devanagari font hierarchy to the mātrā page and shared example cards. No verse text or logic changed.

## v0.8.4 — Vavilla literary supplement (2026-12-16)
- Source: user-supplied proofread 1944 Vavilla विक्रमार्कचरित्रम् OCR. वृत्तरत्नाकरः, व्रतिमङ्गला and आर्याशतकम् remain principal references; this is supplementary. 345 verse records screened for Āryā-family core. All 25 Gīti and 5 Āryā occurrences extracted. 25 + 4 pass basic counts and gaṇa structure with permitted half-final guru; v-276 fails. v-149 has unresolved sixth-group word boundary; excluded from teaching bank. Variants v-162/v-052 and v-220/v-078 kept together. v-049/v-313 (Viyoginī) also have Vaitālīya cadence, v-291 (Puṣpitāgrā) also Aupacchandasika cadence; v-207 labelled Aupacchandasika passes. 30 unique added examples: 23 Gīti, 3 Āryā, 2 Vaitālīya, 2 Aupacchandasika. 62 shared mātrā examples total; 79 main anthology entries. Original readings/footnotes in VIKRAMA_METRE_AUDIT.md and audit tab. No emendations adopted. Basic group/cadence verification is not full yati/word-boundary or textual certification. Full rare metre screening and full Vratimaṅgalā transcription outstanding.
- Next: finish primary-source transcription, yati checks (especially v-149) and Āryāśataka examples; then chapter 5. Preserve shared database, source distinctions and large Sanskrit fonts.

Testing: independent Python phoneme-stream scan and existing JavaScript scanner agree on all 30 requested occurrences (including the irregular v-276). All 345 records also screened for three cadence signatures, yielding only the four listed matches. Local Chromium with embedded repository assets: 62 mātrā cards, source filter 30, Gīti filter 23, audit 34, classification exercise reveal/next, main anthology 79 and shared Piṅgala rendering passed; no page errors; one example checked at 390px with zero horizontal overflow. Direct local HTTP access blocked; deployed GitHub Pages not tested.


## v0.9.0 — Chapter 5 working edition
44 draft sūtra records added to study, visual recall and sequential recall (194 records across five chapters). All Chapter 5 readings, explanations, diagrams and page anchors require full Vratimaṅgalā collation; see CHAPTER5_REVIEW.md. Two supplementary Vavilla verse cards; no complete traditional example transcription yet. Next: verify Chapter 5 and add source verses, then Chapters 6–8.

## v0.9.1 — लघुगुरुचिह्नानि
Teacher-requested traditional notation throughout: लघुः `।`, गुरुः `ऽ` (वृत्तरत्नाकरः 1.9). Shared display helper, no change to metre classification, data, or source quotations.
