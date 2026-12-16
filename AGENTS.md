# AGENTS.md — छन्दोदीपिका / पिङ्गलचित्रदीपिका

## Purpose and scope
Sanskrit-first, interactive, scholarly and accessible learning resource for Vedic and classical prosody, metre analysis, composition and memorization of the entire Piṅgala Chandaḥsūtra. The author is Laks Iyer. Repository: `laksiyer/chandas-tutor`; Windows working directory `F:\github\chandas-tutor`. Public site: https://laksiyer.github.io/chandas-tutor/ ; Piṅgala: https://laksiyer.github.io/chandas-tutor/pingala/ .

## Before making changes
- Read `PROJECT_STATUS.md`, `README.md`, `REVIEW.md`, and inspect the actual working tree. Compare with the latest committed version; do not assume a prior chat's proposed change was deployed.
- Maintain existing functionality and relative paths. Static HTML/CSS/JS; no build or server required. Prefer lightweight local-browser tools; no external code unless license and attribution have been reviewed.
- Do not silently change readings, accents, references, numbering, dedications or user-approved Sanskrit. Keep variants and uncertain readings separate; document all editorial changes. Never manufacture a metre match or claim tests/verification not performed.
- Preserve existing teacher acknowledgements (collapsible गुरुस्मरणम्) including शारदामहोदया, रामण्णवर्याः, नरेशमहोदयः and सौम्या कृष्णपुर् महोदया, with existing links and काव्य wordplay. Preserve source acknowledgements; do not imply endorsement.

## Design and learning
- Simple, elegant Sanskrit as the primary language; optional English. Large legible Devanagari; Krishna Sanskrit if installed, appropriate fallbacks. No bundled fonts. Warm ivory, maroon, forest green, subdued ochre; avoid clutter and em dashes. Mobile-friendly.
- Original सूत्रम्/लक्षणम् first, then चित्रम् and सरलार्थः; traditional commentary separately accessible. Make the picture itself communicate the rule, inspired by Oliver Byrne's illustrated Euclid. A figure should cue recall of the original sūtra.
- Keep visual study, figure-to-sūtra recall, sequential recall and स्मरणोपायः; eventually add chapter recitation/audio, gap filling and persistent review. Preserve primary sequence; label edition variants separately.
- Vedic: neutral equal-size numbered अक्षर cells, accented source mantra visible in atlas by default; distinguish pādas by colour, never imply classical laghu/guru rules apply mechanically. Basic classification uses pāda arrangement and syllable count; Vedic cadence can still constrain weight. Counting groups are not recitational pauses or padapāṭha. Preserve svaras exactly as sourced; display व्यूहः / इयादिपूरणः separately, never silently repair mantra text. Cite source and commentary for every example.
- Classical: display laghu/guru symbols and aligned gaṇa brackets, distinct mātrā widths (guru twice laghu), yati when known. Teach ordinary rules and exceptions with clear examples. Preserve the two-stage weight then gaṇa practice on the same pāda. Composition feedback is metrical, not grammatical or semantic validation.
- Library: ascending syllable counts by traditional class, separate mātrā families, add only verified verses gradually, especially Nītiśataka. Keep current site name until user decides otherwise.

## Sources and editorial hierarchy
- Classical teaching: Kedārabhaṭṭa's वृत्तरत्नाकरः; ऋग्वेदप्रातिशाख्यम् for अक्षरम्. Original Chandas.pptx and Dr. Sowmya Krishnapur's Vyoma course (https://www.sanskritfromhome.org/course-details/chandas-7242) underpin the initial teaching material.
- Piṅgala primary Chapters 1–3 follow Ānandajoti Bhikkhu's Kāvyamālā-based digital text (1938 edition); alternate readings in Wikisource and other editions separately labelled. Chapter 4 currently follows provisional transcription of the user-supplied 1968 व्रतिमङ्गला edition; collate before declaring authoritative.
- Consult Halāyudha's मृतसञ्जीवनी and Muni Medhāvratācārya's व्रतिमङ्गला in parallel. The latter supplies examples, mnemonic dialogue and traditional diagrams. Source scan: https://archive.org/details/ajMG_chandas-shastram-of-maharshi-pingal-edited-with-vrati-mangala-vritti-by-medha-vr ; the full mounted user PDF has 286 pages; earlier 150-page preview was incomplete. Later mathematical material is present; check page mapping and final chapters before relying on it. Printed pp. 23–45 = PDF pp. 27–49; printed pp. 46–82 = PDF pp. 50–86. Do not assume full eight chapters are present in this scan.
- Vedic examples: compare traditional commentary, Kātyāyana's सर्वानुक्रमणी with षड्गुरुशिष्य's वेदार्थदीपिका (Macdonell 1886), and an accented recension witness; compare Van Nooten/Holland metrically restored Rigveda where appropriate. Use Narsalay's Chandas as Vedanga (TTD 2019) as a lead, not unquestionable authority. Source links and review flags in the data must remain.
- External analysis: Skrutable (https://skrutable.info/), Shreevatsa R (https://sanskritmetres.appspot.com/ ; GPL-2.0 source), retain Chandojñānam research credit but do not rely on its unavailable web interface. No imported third-party classifier yet.

## Release discipline
- Update `PROJECT_STATUS.md` after every significant change, with exact version, tests performed, outstanding items and next task. Append release notes to README and review notes to REVIEW. Preserve prior notes unless correcting with an explicit explanation.
- Check JS syntax, all affected navigation, sample data and edge cases, recall, atlas filters, narrow mobile width and relative links; report what was actually tested. Test deployed site separately if accessible.
- Keep releases cumulative and preserve the `pingala/` directory. Do not push or publish without user authorization. Provide exact changed files or a complete ZIP for the user to commit through GitHub Desktop.
