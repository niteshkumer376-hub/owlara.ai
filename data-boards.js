/* OWLORA MULTI-STATE DATA STORE (Maharashtra SSC & Rajasthan RBSE) */
window.OWLORA_FEATURES = [
  { id: 'notes', badge: 'NOTES', title: 'Chapter Notes', desc: 'Complete chapter summaries, laws, SI units & board definitions.', style: 'accent' },
  { id: 'diagrams', badge: '3D DIAGRAMS', title: '3D Diagrams & Atlas', desc: 'Interactive rotatable 3D visuals with exam labeling tips.', style: '' },
  { id: 'mindmaps', badge: 'MIND MAPS', title: 'Visual Mind Maps', desc: 'Chapter concept trees connecting formulas & core topics.', style: 'accent' },
  { id: 'audio', badge: 'AUDIOBOOKS', title: 'Audio Lessons', desc: 'Spoken chapter revision player with speed control.', style: 'dark' },
  { id: 'pyq', badge: 'BOARD PYQs', title: 'Previous Year Papers', desc: 'Solved board exam questions with official mark steps.', style: '' },
  { id: 'practice', badge: 'QUIZ ARENA', title: 'Question Practice', desc: 'Interactive MCQs with instant answer evaluation & score.', style: 'accent' },
  { id: 'timer', badge: 'FOCUS LOCK', title: 'Study Timer', desc: '25–90 min focus countdown & subject-wise time tracker.', style: '' },
  { id: 'ai', badge: 'AI TEACHER', title: 'OWLORA AI Tutor', desc: 'Live OpenRouter + board-aware doubt solver in EN/HI/MR.', style: 'dark' }
];

window.OWLORA_BOARDS = {
  maharashtra: {
    key: 'maharashtra',
    name: 'Maharashtra State Board',
    shortLabel: 'Maharashtra Board (SSC)',
    pillCode: 'MH · SSC',
    badgeText: 'Maharashtra State Board (Balbharati Pattern)',
    heroTitle: 'Maharashtra SSC Smart Portal with <span class="hl">Balbharati</span> Notes, 3D Diagrams &amp; AI.',
    heroSub: 'महाराष्ट्र राज्य मंडळ (SSC Class 10 Balbharati) अभ्यासक्रमावर आधारित संपूर्ण स्मार्ट पोर्टल.',
    heroDesc: 'Science 1 & 2, Maths, SST, Hindi & English notes, 3D Biology visuals, Mind Maps, Audiobooks, Board PYQs, Practice Arena, and OWLORA AI Tutor.',
    subjects: ['Science & Technology', 'Mathematics', 'Social Science (SST)', 'Hindi (कुमारभारती)', 'English (Kumarbharati)'],
    notes: [
      { subject: 'Science 1', chapter: '1. Gravitation', summary: 'Universal Law of Gravitation F = G·m1·m2 / r² (G = 6.67 × 10⁻¹¹ N·m²/kg²). Kepler’s 3 planetary laws, acceleration due to gravity g = GM/R² ≈ 9.8 m/s², free fall, mass vs weight, and escape velocity v_esc = √(2GM/R) ≈ 11.2 km/s.' },
      { subject: 'Science 1', chapter: '2. Periodic Classification of Elements', summary: 'Dobereiner Triads, Newlands Octaves, Mendeleev Periodic Table (atomic mass), and Modern Periodic Law (atomic number). Trends across periods & groups: valency, atomic radius, metallic & non-metallic character.' },
      { subject: 'Science 2', chapter: '1. Heredity and Evolution', summary: 'Transcription, translation, and translocation in protein synthesis (DNA → mRNA → Protein). Darwin’s theory of natural selection, Lamarckism, fossils, and morphological/anatomical evidences.' },
      { subject: 'Mathematics', chapter: 'Linear Equations in Two Variables', summary: 'ax + by = c. Solve via elimination, substitution, graphical method, or Cramer’s Rule: x = Dx/D, y = Dy/D (D ≠ 0).' },
      { subject: 'Social Science', chapter: 'Historiography & Indian Heritage', summary: 'Development of modern historiography, oral/written/material sources, Maratha & Bakhar literature, applied history and heritage conservation.' }
    ],
    diagrams: [
      { id: 'heart', title: 'Human Heart (Double Circulation)', sub: 'Science 2 · Life Processes', labels: ['Right Atrium', 'Right Ventricle', 'Pulmonary Artery', 'Left Atrium', 'Left Ventricle', 'Aorta'], tip: 'Draw septa cleanly; show deoxygenated (blue) & oxygenated (red) blood flow arrows.' },
      { id: 'kepler', title: 'Kepler Elliptical Planetary Orbit', sub: 'Science 1 · Gravitation', labels: ['Sun at Focus F1', 'Perihelion (Fastest)', 'Equal Areas A1 = A2', 'Aphelion (Slowest)'], tip: 'Shade two equal-time sectors clearly when writing 3-mark answer.' },
      { id: 'prism', title: 'Dispersion of Light through Glass Prism', sub: 'Science 1 · Refraction', labels: ['Incident White Ray', 'Violet (Max Deviation)', 'Red (Min Deviation)', 'Angle of Deviation δ'], tip: 'Remember VIBGYOR order from bottom to top.' }
    ],
    mindmaps: [
      { title: 'Gravitation Concept Tree', branches: ['Kepler Laws (Orbit, Area, T² ∝ r³)', 'Newton Law: F = Gm₁m₂/r²', 'g = 9.8 m/s² (0 at Earth center)', 'Escape Velocity = 11.2 km/s'] },
      { title: 'Chemical Reactions Map', branches: ['Combination (A + B → AB)', 'Decomposition (Heat/Light/Elec)', 'Displacement & Double Displacement', 'Oxidation (+O / -H) & Reduction'] },
      { title: 'Coordinate Geometry Quick Map', branches: ['Distance Formula √((x2-x1)²+(y2-y1)²)', 'Section Formula (mx2+nx1)/(m+n)', 'Midpoint ((x1+x2)/2, (y1+y2)/2)', 'Slope m = (y2-y1)/(x2-x1)'] }
    ],
    audio: [
      { title: 'Ch 1: Gravitation Quick Audio Revision', duration: '2 min', script: 'Welcome to Maharashtra SSC Revision. Newton’s Universal Law states every object attracts every other object with force proportional to product of masses and inversely proportional to square of distance. On the moon, mass stays constant while weight becomes one-sixth.' },
      { title: 'Ch 2: Modern Periodic Table Audio Summary', duration: '2 min', script: 'Properties of elements are a periodic function of their atomic numbers. There are 7 periods and 18 groups. Going left to right across a period, atomic radius decreases while electronegativity increases.' }
    ],
    pyqs: [
      { year: 'SSC March 2024 · 2 Marks', q: 'Distinguish between Mass and Weight (any 2 points).', a: '1) Mass is amount of matter (scalar, SI unit kg); Weight is gravitational pull F = mg (vector, SI unit Newton). 2) Mass is constant everywhere; Weight changes with g.' },
      { year: 'SSC March 2023 · 3 Marks', q: 'State Kepler’s three laws of planetary motion.', a: '1) Orbit is an ellipse with Sun at one focus. 2) Radius vector sweeps equal areas in equal time intervals. 3) T² ∝ r³ (square of time period is proportional to cube of mean distance).' }
    ],
    mcqs: [
      { q: 'What is the SI unit of Universal Gravitational Constant G?', options: ['N·m²/kg²', 'm/s²', 'Newton', 'kg·m/s'], ans: 0, exp: 'From F = G(m1·m2)/r², G = F·r²/(m1·m2), giving N·m²/kg².' },
      { q: 'Which halogen is in liquid state at room temperature?', options: ['Fluorine', 'Chlorine', 'Bromine', 'Iodine'], ans: 2, exp: 'Bromine (Br2) is the only liquid non-metal halogen at room temperature.' },
      { q: 'Value of g at the exact center of Earth is:', options: ['9.8 m/s²', '1.63 m/s²', 'Zero', 'Infinity'], ans: 2, exp: 'Gravitational pull cancels equally in all directions at Earth’s center, so g = 0.' }
    ]
  },

  rajasthan: {
    key: 'rajasthan',
    name: 'Rajasthan State Board (RBSE)',
    shortLabel: 'Rajasthan Board (RBSE)',
    pillCode: 'RJ · RBSE',
    badgeText: 'Rajasthan State Board · RBSE / NCERT Pattern (BSER Ajmer)',
    heroTitle: 'Rajasthan Board (RBSE) Smart Hub with <span class="hl">NCERT Notes</span>, Maths, Science &amp; Media.',
    heroSub: 'राजस्थान माध्यमिक शिक्षा बोर्ड (RBSE अजमेर) के विद्यार्थियों के लिए संपूर्ण स्मार्ट अध्ययन मंच।',
    heroDesc: 'RBSE Ajmer NCERT pattern subjects for Maths, Science, SST, Hindi & English — notes, 3D diagrams, mind maps, audio, model PYQs, MCQ arena & AI Tutor ready for your RBSE content updates.',
    subjects: ['Mathematics (गणित)', 'Science (विज्ञान)', 'Social Science (सामाजिक विज्ञान)', 'Hindi (क्षितिज / कृतिका)', 'English (First Flight)'],
    notes: [
      { subject: 'Science (विज्ञान)', chapter: 'Ch 1: रासायनिक अभिक्रियाएँ एवं समीकरण (Chemical Reactions)', summary: 'Balanced chemical equations obey Law of Conservation of Mass. Types: Combination (संयोजन), Decomposition (वियोजन), Displacement (विस्थापन), Double Displacement, Oxidation-Reduction (Redox) & Rancidity.' },
      { subject: 'Science (विज्ञान)', chapter: 'Ch 10: प्रकाश - परावर्तन तथा अपवर्तन (Light)', summary: 'Mirror formula: 1/v + 1/u = 1/f. Lens formula: 1/v - 1/u = 1/f. Snell’s law sin i / sin r = constant (refractive index n). Power of lens P = 1/f (Dioptre).' },
      { subject: 'Mathematics (गणित)', chapter: 'Ch 4: द्विघात समीकरण (Quadratic Equations)', summary: 'Standard form ax² + bx + c = 0 (a ≠ 0). Sridharacharya / Quadratic formula: x = (-b ± √(b² - 4ac)) / 2a. Discriminant D = b² - 4ac decides nature of roots.' },
      { subject: 'Social Science', chapter: 'RBSE History & Geography Overview', summary: 'Nationalism in Europe & India, Resources & Development, Agriculture, Federalism, and Sectors of Indian Economy — slot ready for your detailed RBSE media & PDF notes.' },
      { subject: 'Hindi / English', chapter: 'क्षितिज, कृतिका, First Flight & Grammar', summary: 'RBSE Class 10 prose, poetry, unseen passage, letter/essay formats, and model paper blueprints — ready for your custom RBSE notes & media upload.' }
    ],
    diagrams: [
      { id: 'heart', title: 'मानव हृदय (Human Heart & Circulation)', sub: 'RBSE Science · जैव प्रक्रम', labels: ['दायाँ आलिंद', 'दायाँ निलय', 'बायाँ आलिंद', 'बायाँ निलय', 'महाधमनी (Aorta)'], tip: 'RBSE board exams award full marks for neat arrows showing double circulation.' },
      { id: 'prism', title: 'प्रिज्म द्वारा श्वेत प्रकाश का विक्षेपण', sub: 'RBSE Science · मानव नेत्र एवं रंगबिरंगा संसार', labels: ['आपतित किरण', 'विचलन कोण', 'बैंगनी (सर्वाधिक झुकाव)', 'लाल (न्यूनतम झुकाव)'], tip: 'बैंगनी रंग सबसे नीचे और लाल सबसे ऊपर दिखता है।' },
      { id: 'kepler', title: 'Sridharacharya Parabola & Physics Vectors', sub: 'RBSE Maths / Science Visual', labels: ['Vertex (-b/2a)', 'Axis of Symmetry', 'Discriminant D > 0'], tip: 'Check D = b² - 4ac before sketching real roots on the X-axis.' }
    ],
    mindmaps: [
      { title: 'RBSE Maths: द्विघात समीकरण Map', branches: ['मानक रूप: ax² + bx + c = 0', 'श्रीधराचार्य सूत्र: (-b ± √D) / 2a', 'D > 0 (दो भिन्न वास्तविक मूल)', 'D = 0 (समान मूल), D < 0 (काल्पनिक)'] },
      { title: 'RBSE Science: अम्ल, क्षारक एवं लवण', branches: ['अम्ल: H⁺ आयन, नीले लिटमस को लाल', 'क्षारक: OH⁻ आयन, लाल को नीला', 'pH स्केल (0 से 14, शुद्ध जल = 7)', 'प्लास्टर ऑफ पेरिस: CaSO₄·½H₂O'] },
      { title: 'RBSE SST: लोकतंत्र और अर्थव्यवस्था', branches: ['सत्ता की साझेदारी व संघवाद', 'संसाधन एवं विकास (मृदा प्रकार)', 'भारतीय अर्थव्यवस्था के 3 क्षेत्रक', 'RBSE Custom Media Slot Ready'] }
    ],
    audio: [
      { title: 'RBSE Science Ch 1 Audio (Chemical Reactions)', duration: '2 min', script: 'राजस्थान बोर्ड विज्ञान कक्षा 10 रिवीजन। जब दो या दो से अधिक पदार्थ मिलकर एकल उत्पाद बनाते हैं तो उसे संयोजन अभिक्रिया कहते हैं। किसी अभिक्रिया में ऑक्सीजन की वृद्धि या हाइड्रोजन का ह्रास ऑक्सीकरण कहलाता है।' },
      { title: 'RBSE Maths Formula Audio (Sridharacharya & AP)', duration: '2 min', script: 'RBSE Mathematics quick revision. For arithmetic progression, nth term an equals a plus n minus 1 times d. For quadratic equation, discriminant D equals b square minus 4ac.' }
    ],
    pyqs: [
      { year: 'RBSE Model Paper · 2 Marks', q: 'विरंजक चूर्ण (Bleaching Powder) का रासायनिक सूत्र एवं दो उपयोग लिखिए।', a: 'सूत्र: CaOCl₂ (कैल्शियम ऑक्सीक्लोराइड)। उपयोग: 1) वस्त्र उद्योग में सूती व लिनेन के विरंजन में, 2) पीने के जल को जीवाणुओं से मुक्त करने में।' },
      { year: 'RBSE Paper · 3 Marks', q: 'द्विघात समीकरण 2x² - 7x + 3 = 0 के मूल श्रीधराचार्य सूत्र से ज्ञात कीजिए।', a: 'a=2, b=-7, c=3 -> D = (-7)² - 4(2)(3) = 49 - 24 = 25. x = (7 ± 5)/4 => x = 3 या x = 1/2.' }
    ],
    mcqs: [
      { q: 'शुद्ध जल (Pure Water) का pH मान कितना होता है?', options: ['0', '5', '7', '14'], ans: 2, exp: 'शुद्ध जल उदासीन (neutral) होता है, इसलिए इसका pH मान 7 होता है।' },
      { q: 'द्विघात समीकरण ax² + bx + c = 0 के मूल वास्तविक व समान होने की शर्त:', options: ['b² - 4ac > 0', 'b² - 4ac = 0', 'b² - 4ac < 0', 'a = 0'], ans: 1, exp: 'विविक्तकर D = b² - 4ac = 0 होने पर दोनों मूल वास्तविक और बराबर होते हैं।' },
      { q: 'लेंस की क्षमता (Power of Lens) का SI मात्रक क्या है?', options: ['मीटर', 'डायोप्टर (Dioptre)', 'वाट', 'जूल'], ans: 1, exp: 'लेंस की क्षमता P = 1/f का SI मात्रक डायोप्टर (D) होता है।' }
    ]
  }
};
