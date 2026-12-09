# छन्दोदीपिका | Chandas Tutor 0.2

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
