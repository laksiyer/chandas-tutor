# Initial editorial review

The uploaded presentation is preserved unchanged. The following findings are preliminary, not a full 80-slide proofread.

| Slide | Finding / treatment |
|---|---|
| 4 | मम्मट's काव्यं यशसे… is from काव्यप्रकाशः (first ullāsa), not भावप्रकाशः. Opening literary theory deferred. |
| 9–13 | Vowel nuclei determine syllable count; displayed orthographic chunks may begin with conjuncts. A preceding short vowel becomes heavy before a cluster; the cluster's own syllable is not necessarily heavy. Short vowels at pāda end may be heavy by convention where permitted. Special cluster exceptions from VR 1.10–11 deferred. |
| 14 | Counts 12/18/12/15 retained for अविनयमपनय विष्णो. Mātrā count alone is not a full Āryā definition. |
| 15–17 | Yati at 12+7 in Śārdūlavikrīḍita; varṇa-gaṇas distinguished from mātrā-gaṇas (VR 1.7–8). |
| 26, 29 | उपेन्द्रवद्ज्रा and उपेन्द्रवज्रेन्द्रवज्रययोः appear to be typographical errors; normalize to उपेन्द्रवज्रा, and use इन्द्रवज्रोपेन्द्रवज्रयोः in explanation. |
| 37 | असंक्षयं vs असंशयं (the latter occurs in the slide's own anvaya); verify against a chosen edition before conversion. |
| 43 | मुहुर्मुरपि appears to be a typo for मुहुर्मुहुरपि; verify edition. |
| 56–57 | The simplified śloka rule must be qualified: odd-pāda vipulās and other constraints exist. Do not equate all 8-syllable patterns with valid ślokas. |
| 63 | गीति (12-18-12-8) should be 12-18-12-18, as the slide's own table and slide 64 indicate. |
| 66 | “१२ पदानाम्” in the description of पथ्या likely means १२ मात्राणाम्; check wording with reference text. |
| 68–78 | Combinatorial material retained for a later phase; check prastāra ordering, binary analogy, and textual variants. |

The lesson uses ordinary classical metre rules, not Vedic prosody. In the sample verse, कविताशाखाम् is shown at the pāda boundary (the slide also uses शाखां before वन्दे in connected text); similarly final म् is retained in isolated pādas. These are display decisions, not new textual readings. Full sources, attributions, recitation examples and all individual metre definitions remain to be reviewed with the teacher.

## v0.3 — verse collection

- 49 example entries (including two Sarasvatī variants, and three provisional image transcriptions, slides 63 and 65); separate supplemental quotations section. Repeated examples were consolidated. The original PPTX remains the authority for what the teacher supplied. This is not a full diplomatic edition of the deck or a verified edition of every cited kāvya.
- Normalizations in the transcriptions include spacing, danda/visarga forms, m/ṃ at isolated pāda boundaries, and obvious typing slips. Examples include slide 37 असंक्षयं → असंशयं (also in the slide's anvaya), slide 43 मुहुर्मुरपि → मुहुर्मुहुरपि, slide 58 मा निषादः → मा निषाद, and slide 25 शशीकोटि → शशिकोटि (confirmed against https://sanskritdocuments.org/doc_vishhnu/vishnupanchAyudh.html; pattern also agrees). Sanskrit Documents contributors are acknowledged.
- Slide 65 मूकपञ्चशती example has 12–18–12–18 mātrās by ordinary counting, consistent with गीति counts; displayed as गीति with an explicit note about the slide's आर्या classification. This is not a complete classification of its mātrā-gaṇas. Text checked against https://www.kamakoti.org/kamakoti/stotra/Mukapanchashati/Mukapanchashati_Aryashatakam_Sanskrit.htm; contributors acknowledged.
- Three image-derived examples (63, 65) retain provisional transcription status. The short examples from the mathematical and literary-theory sections are included as quotations where transcribed; full mathematical lessons and a diplomatic transcription of all diagrams remain deferred.
- Individual varṇa patterns compared with gaṇa definitions, with optional pāda-final laghu recognized. The tool checks ordinary syllable weights only; special conjunct exceptions, śloka vipulā rules, and full mātrā-gaṇa constraints are not implemented. A successful pattern check is not textual verification. The Wikisource chapter 3 text was consulted; apparent variants or incomplete readings there were not silently adopted (e.g., उपजातिः, प्रहर्षिणी, पञ्चचामरम्).
- Verse library analyzes supplied examples only. The internal scanner is not a general-purpose Sanskrit metre identifier. No external code or font files are bundled. Font preference: Krishna Sanskrit if installed, then installed Devanagari fallbacks. Synthetic beat timing is not authentic recitation.

## Version 0.4 — teaching review

* अक्षरम्: quoted the first half of ऋग्वेदप्रातिशाख्यम् 18.17 with a linked acknowledgement; the सरलार्थः is original pedagogical wording, not a quotation from Kedāra. Verified against विश्वासटिप्पन्यः online.
* Laghu/guru: moved the previously cited Vṛttaratnākara rule above the illustrated explanations. A conjunct at the beginning of an isolated syllable does not itself make that syllable heavy; the preceding short vowel is affected. Final optional guru is context-dependent.
* Mātrā: the first pāda of अविनयमपनय विष्णो has eight ordinary light syllables, followed by heavy वि (before ष्ण्) and heavy ष्णो, giving 10 syllables and 12 mātrās. The new numbered grid shows this explicitly.
* Gaṇa mnemonic: use the reading in slide 16, also found in the commentary available at Sanskrit Wikisource. The individual gaṇa labels are bracketed directly below the patterns.
* Verse library: traditional class headers by syllable count, with the class distinct from the specific metre; आर्या-family entries remain separate. The count in parentheses is per pāda, not per verse. The existing 49 verse entries and their editorial notes are retained.
* Two-stage practice: ordinary weights and varṇa-gaṇas only. Optional final weights are accepted for this exercise rather than treated as a full metre-identification check. Special cluster exceptions, full अनुष्टुप् and आर्या-family validation and complete edition-based textual checking remain outstanding.

## Version 0.5

The 49-entry library and teacher acknowledgement are preserved from 0.4.1. The cluster examples are original teaching illustrations based on the supplied slides and the ordinary Vṛttaratnākara rule. The composition exercise is restricted to ordinary Devanagari scansion and a simplified pathyā cadence; it does not establish grammatical, semantic or complete metrical correctness, nor does it handle vipulā or all cluster exceptions. Its editable fields are independent pādas (no automatic sandhi). No external classifier is incorporated.

The mathematical demonstrations follow the slides' guru-first, leftmost-first enumeration. The correspondence between rank and modern little-endian binary value plus one is an explanatory implementation. Naṣṭa uses odd → guru, add one and halve; even → laghu, halve. Uddiṣṭa sums the powers of two over light positions and adds one. Meru displays binomial counts and corresponding patterns, associated with Halāyudha's commentary tradition. Compare Vṛttaratnākara chapter 6, TransLiteral Foundations (linked in README and website); readings and numbering differ by edition. This is not a full historical edition or an implementation of all six pratyayas. The quoted opening kārikā follows the user's slides (सङ्ख्या चैव variant).

## Version 0.5.1

Composition now defaults to श्लोकः (अनुष्टुप्), with उपजातिः and भुजङ्गप्रयातम् as optional templates. The śloka check is not exhaustive: it checks the normal 5–7 cadence, warns about ordinary opening restrictions, and flags nonstandard odd-pāda cadences for vipulā review. It does not decide whether a particular vipulā is valid, nor check word boundaries/yati, grammar, meaning, or special optional consonant-cluster weight rules. The other two templates check ordinary weight patterns; a complete Upajāti example must mix the two types. No external code is used. Tested all three examples, switching drafts, the odd-pāda review marker and mobile width in Chromium with scripts embedded for testing; no JavaScript errors in those checks.

## Version 0.6

The standalone analyser is a limited ordinary-rule matcher, not an independent textual verification. Corpus regression: 46 of 49 entries returned the stored metre among their candidates (including qualified śloka and mātrā-count candidates); the three image-derived entries labelled आर्या-परिवारः, विपुला and चपला did not match and remain outside current classification coverage. This measures agreement with the existing teaching collection, not accuracy on a held-out corpus. No third-party source code was integrated. Classical Sanskrit Devanagari only, explicit pāda boundaries, ordinary rules; yati, vipulā, optional special consonant-cluster cases and mātrā-gaṇa rules are not fully checked. Links and attribution: https://skrutable.info/ (Tyler Neill); https://sanskrit.iitk.ac.in/jnanasangraha/chanda/ (Hrishikesh Terdalkar and Arnab Bhattacharya, IIT Kanpur). Tests in Chromium with local scripts embedded in the test page because direct file navigation is restricted in this environment: 12 sections, example Mandākrāntā, śloka/upajāti/bhujaṅgaprayāta/āryā/gīti, invalid Latin input, final-weight toggle, वक्रता and क्रियते, mobile width 390px. No JS errors. Deployment not tested.

## Version 0.6.1

Personal teacher dedication expanded at the author’s request. Official IIT Bombay profile and Vyoma course links checked. No changes to verse data, lesson logic, metrical analysis or mathematics. The काव्यम् motif is ornamental, not a phonetic derivation.

## Version 0.6.2

गुरुस्मरणम् is a collapsible section, closed by default. The header link opens it and navigates to it. All dedication text and teacher links are preserved. No lesson or analysis logic changed.

## Version 0.6.3

Added introductory Vedic diagrams for common stanza shapes only (24, 28, 32, 36, 40, 44, 48 syllables), with a manual syllable division for Ṛgveda 1.1.1. No new Vedic analysis algorithm; accent-aware parsing, metrical restoration, cadence, yati and variants await separate review. See Piṅgala chapter 2 and the Ṛgvedaprātiśākhya. Colours of the stanza diagrams denote alternating pādas, not laghu/guru. Replaced inaccessible Chandojñānam interface link with Sanskrit metres by Shreevatsa R, preserving the Chandojñānam source repository and attribution. Website landing page was accessible at review time; external form submission not tested. No external code reused.

## Version 0.6.4

Added a prominent Sanskrit-first clarification of the distinction between basic Vedic metre classification and full quantitative scansion; English remains optional. See README references. No change to examples, diagrams, analyser or other lesson logic.

## Version 0.6.5

Composition templates reuse the existing library's definitions and select four-pāda examples that agree with the ordinary scanner. Existing readings and editorial notes are retained; there is no independent textual or philological verification in this revision. A dropdown groups the 17 options by syllable count. Tested all 68 example pādas (ordinary length and weight checks), short and overlong input in each template, clearing, independent in-session drafts, all 13 sections, and the 21-syllable template at 390px viewport (no horizontal page overflow) in Chromium with the local scripts embedded. No JavaScript errors in these checks. Deployed site not tested. Yati is informational, full vipulā and special cluster rules remain incomplete, grammar and meaning are not checked, and mātrā composition is deferred. The Vedic introduction and analyser are unchanged.

## Version 0.7.0

Integrated the Piṅgala prototype under `pingala/` with a primary study sequence of 97 sūtras. Chapter 3 follows the 66-sūtra sequence of Ānandajoti's digital text, with selected Wikisource variants and three extra sūtras displayed separately. The chapter explanations are provisional teaching paraphrases, not commentary quotations. Figures for abstract rules are schematic; numerical pāda diagrams do not claim to be attested mantra examples. Printed-edition collation and scholarly review are pending, as are full commentaries and audio. Local Chromium checks use embedded local scripts, because direct navigation is restricted: all 13 main lessons, relative navigation targets, Chapter 1 mnemonic, Chapter 2 matrix, Chapter 3 comparison families and recall queues at 390px width. Actual deployed navigation not tested. No changes to the existing verse, composition or analyser JS files.

## Version 0.7.1

Added `pingala/vedic-examples.js`, accented example panels, three display modes, example navigation, a separate unaccented metrical-restoration illustration for Sāvitrī, and a corrected accented Agni counting example in the main lesson. Chapter 3's Śaṅkumatī schematic uses 5+8+8+8; the cited transmitted example instead counts 5+8+7+8 in the chosen division and is explicitly provisional. The Vārāhī candidate is disputed and does not match the expected 6+9+9 under the ordinary division; no forced segmentation is supplied. Count cells are vowel-bearing written groups, not phonetic syllables. Accent text was checked against the linked digital source, not a printed critical edition or a recitation authority. Some sūtras still have only schematic illustrations. No automatic Vedic scansion has been added.

JavaScript syntax and local embedded Chromium tests passed: all 27 example placements, display-mode changes, example jump, expand/collapse, Sāvitrī's 23 transmitted cells and separate eight-cell restored first pāda, 28-cell Pura-uṣṇih, existing Piṅgala navigation and all 13 main lesson navigation buttons. No horizontal page overflow at 390px width. Deployed GitHub Pages site not tested.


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


## v0.8.0 review
- The new 53-sūtra text is a provisional transcription, not a critically collated text; marked readings and brief explanations require teacher review.
- The five new long-metre examples preserve the sourced accent signs; some editorial pāda divisions and their counts differ from nominal metre labels, especially RV 2.22.3 (commentary calls it atiśakvarī, another witness calls it svarāṭ-śakvarī). Do not force agreement.
- Ten other long-metre classes have source-reference leads, not complete accented illustrated examples. Some source numerals are unclear; verify before relying on them.
- The new classical diagrams are conceptual; complete textual examples, full rule-by-rule interpretation and validators for the mātrā families are still pending. Earlier example review flags are retained.
- The atlas is based on a shared static dataset, not a comprehensive Anukramaṇī database.

## v0.8.1 review
- New records follow व्रतिमङ्गला printed pp. 46–50. Counts of the new displayed, editorial pāda divisions vs traditional class totals: अत्यष्टिः 67/68; धृतिः 70/72; अतिधृतिः 68/76; कृतिः 80/80; प्रकृतिः 84/84; आकृतिः 89/88; विकृतिः 90/92; संस्कृतिः 95/96; अभिकृतिः 98/100; उत्कृतिः 102/104. These are not automatic validations. The first three require checking against restored RV and traditional annotations; in particular the 8-syllable atidhṛti discrepancy is unresolved. TA 4 includes च in ज्योक्च सूर्यं दृशे where the commentary omits it; do not silently drop it. TA 10.24 in the commentary corresponds to 10.31 in the linked digital witness. TA 4 exact subsection numbering still requires collation.
- The quoted pādas use editorial splitting at cross-pāda sandhi; full source text is available separately. In TB 3.6.14 the source uses ग्ं for a nasal mark, converted to ꣳ in counting groups, with editorial hyphens removed; unchanged original is retained separately. TB 2.6.11, TB 2.6.14.11 and VS 21.43 omit the unquoted surrounding material in the counting view, with full reading available. Independent recension and Anukramaṇī review pending. Earlier data and caveats unchanged.
- Local embedded Chromium at 390px: main 13 navigation controls present, Vedic section 68 cards, long family 15, search प्रकृतिः, practice/count switch, source expansion, Chapter 4 53 cards/15 example cards, recall reveal enabled. No JS errors and no page-width overflow in these checks. JS syntax checked for chapter4.js and vedic-atlas.js. New cell arrays reconstruct each displayed pāda after removing spaces/punctuation. Deployment not tested.

## v0.8.2 — मात्राछन्दोमञ्जूषा (teacher-review draft)
New shared study module, full example browser and basic Āryā-family scanner. 32 records (21 Vratimaṅgalā page-linked working transcriptions, 10 Kedāra supplementary definition verses, 1 Viṣṇuṣaṭpadī). 34/40 of 4.14–53 have related whole-verse records; all 40 have page leads. Remaining source examples, textual collation, full yati/word-boundary and non-Āryā positional validation remain unfinished. The displayed total is computed, not forced. Source readings with count mismatch or unclear text are provisional; do not treat as a critical edition. No scans bundled; check publication rights for modern commentary examples before public distribution. Kedāra text witness: https://sa.wikisource.org/wiki/वृत्तरत्नाकरः/अध्यायः_२ (ancient text; digital source credited). Āryāgīti corrected to 32+32, not 34+34. Cūlikā interpretation corrected per printed p. 81. User's Vikramārkacaritam live link did not load; no verses attributed to it. Āryāśataka source links provided; no verses imported yet. Actual mounted source PDF has 286 pages.

## v0.8.4 — Vavilla literary supplement (2026-12-16)
- Source: user-supplied proofread 1944 Vavilla विक्रमार्कचरित्रम् OCR. वृत्तरत्नाकरः, व्रतिमङ्गला and आर्याशतकम् remain principal references; this is supplementary. 345 verse records screened for Āryā-family core. All 25 Gīti and 5 Āryā occurrences extracted. 25 + 4 pass basic counts and gaṇa structure with permitted half-final guru; v-276 fails. v-149 has unresolved sixth-group word boundary; excluded from teaching bank. Variants v-162/v-052 and v-220/v-078 kept together. v-049/v-313 (Viyoginī) also have Vaitālīya cadence, v-291 (Puṣpitāgrā) also Aupacchandasika cadence; v-207 labelled Aupacchandasika passes. 30 unique added examples: 23 Gīti, 3 Āryā, 2 Vaitālīya, 2 Aupacchandasika. 62 shared mātrā examples total; 79 main anthology entries. Original readings/footnotes in VIKRAMA_METRE_AUDIT.md and audit tab. No emendations adopted. Basic group/cadence verification is not full yati/word-boundary or textual certification. Full rare metre screening and full Vratimaṅgalā transcription outstanding.
- Next: finish primary-source transcription, yati checks (especially v-149) and Āryāśataka examples; then chapter 5. Preserve shared database, source distinctions and large Sanskrit fonts.

Testing: independent Python phoneme-stream scan and existing JavaScript scanner agree on all 30 requested occurrences (including the irregular v-276). All 345 records also screened for three cadence signatures, yielding only the four listed matches. Local Chromium with embedded repository assets: 62 mātrā cards, source filter 30, Gīti filter 23, audit 34, classification exercise reveal/next, main anthology 79 and shared Piṅgala rendering passed; no page errors; one example checked at 390px with zero horizontal overflow. Direct local HTTP access blocked; deployed GitHub Pages not tested.


## v0.9.0 — Chapter 5 working edition
44 draft sūtra records added to study, visual recall and sequential recall (194 records across five chapters). All Chapter 5 readings, explanations, diagrams and page anchors require full Vratimaṅgalā collation; see CHAPTER5_REVIEW.md. Two supplementary Vavilla verse cards; no complete traditional example transcription yet. Next: verify Chapter 5 and add source verses, then Chapters 6–8.

## v0.9.1 notation correction
Display glyphs now use U+0964 and U+093D, following direct teacher feedback on Vṛttaratnākara 1.9. Underlying L/G patterns and Sanskrit source texts preserved. This is a presentation correction, not a new metrical audit.

Local Chromium checks (embedded repository assets): all 13 main lessons, weight/mātrā/gaṇa practice modes, analyser renderer, Piṅgala Chapters 1–5 and recall, and all mātrā tabs rendered with no page errors. JS syntax checks passed. Byte comparisons confirm all verse data, chapter data, labs.js and identify.js unchanged from v0.9.0. Live GitHub Pages not tested.
