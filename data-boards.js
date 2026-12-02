/* OWLORA UNIFIED MULTI-STATE DATA STORE + 3D BIOLOGY DIAGRAMS CATALOG (CLASS 6 TO 12) */
window.OWLORA_FEATURES = [
  { id: 'notes', badge: 'NOTES', title: 'Chapter Notes', desc: 'Select Subject → Chapter → Notes, Video & Audio summary.', style: 'accent' },
  { id: 'diagrams', badge: '3D DIAGRAMS', title: '3D Diagrams & Atlas', desc: '13 interactive rotatable 3D Biology diagrams with search & labels.', style: '' },
  { id: 'mindmaps', badge: 'MIND MAPS', title: 'Visual Mind Maps', desc: 'Chapter concept trees connecting formulas & core topics.', style: 'accent' },
  { id: 'audio', badge: 'AUDIOBOOKS', title: 'Audio Lessons', desc: 'Spoken chapter revision player with speed control.', style: 'dark' },
  { id: 'pyq', badge: 'BOARD PYQs', title: 'Previous Year Papers', desc: 'Chapter-wise board exam questions with official mark steps.', style: '' },
  { id: 'practice', badge: 'QUIZ ARENA', title: 'Question Practice', desc: 'Chapter MCQs with instant answer evaluation & score.', style: 'accent' },
  { id: 'timer', badge: 'FOCUS LOCK', title: 'Study Timer', desc: '25–90 min focus countdown & subject-wise time tracker.', style: '' },
  { id: 'ai', badge: 'AI TEACHER', title: 'OWLORA AI Tutor', desc: 'Live chapter doubt solver in English & Hindi.', style: 'dark' }
];

/* Shared Class 6-12 Interactive 3D Diagrams Catalog from uploaded bio-3d-diagrams-class6-12 */
window.OWLORA_3D_CHIPS = [
  { id: 'all', label: { english: 'All Diagrams (13)', hindi: 'सभी 3D चित्र (13)' } },
  { id: 'eye_brain', label: { english: 'Eye & Neuron / Mind', hindi: 'मानव नेत्र व तंत्रिका (Mind)' } },
  { id: 'organs', label: { english: 'Kidney & Lungs (Nephron / Alveoli)', hindi: 'वृक्क व फेफड़े (Nephron / Alveoli)' } },
  { id: 'dna_cell', label: { english: 'DNA, Cell & Mitochondria', hindi: 'DNA, कोशिका व माइटोकॉन्ड्रिया' } },
  { id: 'plants', label: { english: 'Flower, Leaf & Chloroplast', hindi: 'पुष्प, पत्ती व हरितलवक' } },
  { id: 'microbes', label: { english: 'Bacteria & Virus', hindi: 'जीवाणु व विषाणु' } }
];

window.OWLORA_3D_DIAGRAMS = [
  {
    id: 'human-eye-3d',
    category: 'eye_brain',
    tag: 'EYE',
    classes: 'Class 10, 12',
    title: { english: 'Human Eye — 3D Cutaway', hindi: 'मानव नेत्र (Human Eye — 3D)' },
    topic: { english: 'Sense organs, cornea, iris, lens & optic nerve.', hindi: 'संवेदी अंग, कॉर्निया, आइरिस, पुतली, लेंस व दृष्टि तंत्रिका।' },
    png: 'assets/3d/png/human-eye-3d.png',
    html: 'assets/3d/html/human-eye-3d.html',
    labels: ['Cornea', 'Iris', 'Pupil', 'Lens', 'Vitreous humour', 'Sclera', 'Optic nerve'],
    keywords: 'eye human eye sight vision aankh netra cornea iris pupil lens optic nerve class 10 12 sense organs'
  },
  {
    id: 'neuron-3d',
    category: 'eye_brain',
    tag: 'NEURON',
    classes: 'Class 10, 11',
    title: { english: 'Neuron — 3D Nerve Cell', hindi: 'तंत्रिका कोशिका (Neuron / Brain — 3D)' },
    topic: { english: 'Control and coordination, neural impulse transmission.', hindi: 'नियंत्रण एवं समन्वय, मस्तिष्क व तंत्रिका आवेग संचरण।' },
    png: 'assets/3d/png/neuron-3d.png',
    html: 'assets/3d/html/neuron-3d.html',
    labels: ['Dendrites', 'Cell body (cyton)', 'Nucleus', 'Myelin sheath', 'Node of Ranvier', 'Axon', 'Axon terminals'],
    keywords: 'neuron brain mind nerve cell nervous system tantrika mastishk dendrites axon myelin cyton class 10 11'
  },
  {
    id: 'nephron-3d',
    category: 'organs',
    tag: 'NEPHRON',
    classes: 'Class 10, 11',
    title: { english: 'Nephron — 3D Kidney Unit', hindi: 'वृक्काणु (Nephron / Kidney — 3D)' },
    topic: { english: 'Excretion, Bowman capsule, Henle loop & filtration.', hindi: 'उत्सर्जन तंत्र, बोमन संपुट, ग्लोमेरुलस एवं नेफ्रॉन निस्यंदन।' },
    png: 'assets/3d/png/nephron-3d.png',
    html: 'assets/3d/html/nephron-3d.html',
    labels: ['Bowman capsule', 'Glomerulus', 'Proximal tubule', 'Loop of Henle', 'Distal tubule', 'Collecting duct', 'Blood capillaries'],
    keywords: 'nephron kidney excretion urine bowman glomerulus henle vrak vrikka utsarjan life processes class 10 11'
  },
  {
    id: 'alveoli-3d',
    category: 'organs',
    tag: 'RESPIRATION',
    classes: 'Class 10, 11',
    title: { english: 'Alveoli & Gas Exchange — 3D', hindi: 'कूपिका व गैस विनिमय (Lungs / Alveoli — 3D)' },
    topic: { english: 'Respiration, breathing and O₂/CO₂ capillary exchange.', hindi: 'श्वसन तंत्र, फेफड़ों की कूपिका एवं ऑक्सीजन-CO₂ विनिमय।' },
    png: 'assets/3d/png/alveoli-3d.png',
    html: 'assets/3d/html/alveoli-3d.html',
    labels: ['Bronchiole', 'Alveolar sac', 'Alveolus', 'Capillary network', 'Thin wall for gas exchange'],
    keywords: 'alveoli lungs breathing respiration gas exchange bronchiole fefade shwasan koopika class 10 11'
  },
  {
    id: 'dna-double-helix',
    category: 'dna_cell',
    tag: 'DNA',
    classes: 'Class 10, 12',
    title: { english: 'DNA — Double Helix', hindi: 'डीएनए द्वि-कुंडलिनी (DNA — Double Helix)' },
    topic: { english: 'Heredity, genes & molecular basis of inheritance.', hindi: 'आनुवंशिकता, जीन तथा आनुवंशिक गुणों की वंशागति।' },
    png: 'assets/3d/png/dna-double-helix.png',
    html: 'assets/3d/html/dna-double-helix.html',
    labels: ['Sugar-phosphate backbone', 'Base pair A-T / G-C', 'Helical turn = 3.4 nm', '5′ end', '3′ end'],
    keywords: 'dna double helix genetics heredity genes base pair molecular inheritance aanuvanshikta class 10 12'
  },
  {
    id: 'animal-cell-3d',
    category: 'dna_cell',
    tag: 'ANIMAL CELL',
    classes: 'Class 8, 9',
    title: { english: 'Animal Cell — 3D Cutaway', hindi: 'जंतु कोशिका (Animal Cell — 3D)' },
    topic: { english: 'Fundamental unit of life, nucleus & cell organelles.', hindi: 'जीवन की मौलिक इकाई, केंद्रक, गॉल्जीकाय व कोशिकांग।' },
    png: 'assets/3d/png/animal-cell-3d.png',
    html: 'assets/3d/html/animal-cell-3d.html',
    labels: ['Cell membrane', 'Nucleus', 'Nucleolus', 'Mitochondrion', 'Rough ER', 'Golgi body', 'Lysosome', 'Centriole', 'Cytoplasm'],
    keywords: 'animal cell jantu koshika nucleus golgi er lysosome centriole cytoplasm organelles class 8 9'
  },
  {
    id: 'plant-cell-3d',
    category: 'dna_cell',
    tag: 'PLANT CELL',
    classes: 'Class 8, 9',
    title: { english: 'Plant Cell — 3D Cutaway', hindi: 'पादप कोशिका (Plant Cell — 3D)' },
    topic: { english: 'Cellulose wall, large central vacuole & chloroplast.', hindi: 'कोशिका भित्ति, बड़ी रिक्तिका, हरितलवक एवं केंद्रक।' },
    png: 'assets/3d/png/plant-cell-3d.png',
    html: 'assets/3d/html/plant-cell-3d.html',
    labels: ['Cell wall (cellulose)', 'Cell membrane', 'Large central vacuole', 'Nucleus', 'Chloroplast', 'Mitochondrion', 'Cytoplasm'],
    keywords: 'plant cell padap koshika cell wall vacuole chloroplast nucleus class 8 9'
  },
  {
    id: 'mitochondrion-3d',
    category: 'dna_cell',
    tag: 'ORGANELLE',
    classes: 'Class 9, 11',
    title: { english: 'Mitochondrion — 3D Cutaway', hindi: 'माइटोकॉन्ड्रिया (Mitochondrion — 3D)' },
    topic: { english: 'Powerhouse of the cell, cristae, ATP & respiration.', hindi: 'कोशिका का ऊर्जा गृह (ATP), क्रिस्टी व आंतरिक झिल्ली।' },
    png: 'assets/3d/png/mitochondrion-3d.png',
    html: 'assets/3d/html/mitochondrion-3d.html',
    labels: ['Outer membrane', 'Inner membrane', 'Cristae', 'Matrix', 'Own DNA & ribosomes'],
    keywords: 'mitochondria mitochondrion powerhouse atp cristae matrix cellular respiration urja grih class 9 11'
  },
  {
    id: 'flower-3d',
    category: 'plants',
    tag: 'FLOWER',
    classes: 'Class 6, 7, 12',
    title: { english: 'Flower — 3D Section', hindi: 'पुष्प की काट (Flower — 3D Section)' },
    topic: { english: 'Parts of flower, pollination & sexual reproduction.', hindi: 'पुष्प के भाग (बाह्यदल, पंखुड़ी, पुंकेसर, स्त्रीकेसर व अंडाशय)।' },
    png: 'assets/3d/png/flower-3d.png',
    html: 'assets/3d/html/flower-3d.html',
    labels: ['Petal (corolla)', 'Sepal (calyx)', 'Anther', 'Filament', 'Stigma', 'Style', 'Ovary with ovules', 'Receptacle'],
    keywords: 'flower phool pushp petal sepal anther stigma ovary pollination reproduction plant class 6 7 12'
  },
  {
    id: 'chloroplast-3d',
    category: 'plants',
    tag: 'PLASTID',
    classes: 'Class 7, 9, 11',
    title: { english: 'Chloroplast — 3D Cutaway', hindi: 'हरितलवक (Chloroplast — 3D)' },
    topic: { english: 'Site of photosynthesis, granum, thylakoids & stroma.', hindi: 'प्रकाश संश्लेषण स्थल, ग्रैना, थायलाकोइड व स्ट्रोमा।' },
    png: 'assets/3d/png/chloroplast-3d.png',
    html: 'assets/3d/html/chloroplast-3d.html',
    labels: ['Outer membrane', 'Inner membrane', 'Granum (stack of thylakoids)', 'Stroma lamella', 'Starch granule', 'Stroma'],
    keywords: 'chloroplast haritlavak plastid chlorophyll photosynthesis granum thylakoid stroma class 7 9 11'
  },
  {
    id: 'leaf-cross-section-3d',
    category: 'plants',
    tag: 'LEAF',
    classes: 'Class 7, 10',
    title: { english: 'Leaf Cross Section — 3D', hindi: 'पत्ती की अनुप्रस्थ काट (Leaf — 3D)' },
    topic: { english: 'Stomata, guard cells, palisade & vascular bundle.', hindi: 'रंध्र (Stomata), द्वार कोशिकाएँ, पर्णमध्योतक व जाइलम-फ्लोएम।' },
    png: 'assets/3d/png/leaf-cross-section-3d.png',
    html: 'assets/3d/html/leaf-cross-section-3d.html',
    labels: ['Cuticle + upper epidermis', 'Palisade mesophyll', 'Spongy mesophyll', 'Vein (xylem + phloem)', 'Stoma with guard cells', 'Air space', 'Lower epidermis'],
    keywords: 'leaf patti stomata photosynthesis guard cells xylem phloem cuticle palisade class 7 10'
  },
  {
    id: 'bacteria-3d',
    category: 'microbes',
    tag: 'PROKARYOTE',
    classes: 'Class 8, 11',
    title: { english: 'Bacterial Cell — 3D', hindi: 'जीवाणु कोशिका (Bacterial Cell — 3D)' },
    topic: { english: 'Microorganisms, prokaryotic nucleoid, plasmid & flagellum.', hindi: 'सूक्ष्मजीव, प्रोकैरियोटिक जीवाणु, प्लाज्मिड व कशाभिका।' },
    png: 'assets/3d/png/bacteria-3d.png',
    html: 'assets/3d/html/bacteria-3d.html',
    labels: ['Capsule', 'Cell wall', 'Plasmid', 'Nucleoid (DNA)', 'Flagellum', 'Pili', 'Cytoplasm'],
    keywords: 'bacteria bacterial cell prokaryote jivanu plasmid flagellum capsule nucleoid microbe class 8 11'
  },
  {
    id: 'bacteriophage-3d',
    category: 'microbes',
    tag: 'VIRUS',
    classes: 'Class 11',
    title: { english: 'Bacteriophage — 3D Virus', hindi: 'जीवाणुभोजी विषाणु (Bacteriophage — 3D)' },
    topic: { english: 'Viral capsid head, DNA, tail sheath & fibres.', hindi: 'वायरस संरचना — कैप्सिड सिर, वायरल DNA व पूँछ तंतु।' },
    png: 'assets/3d/png/bacteriophage-3d.png',
    html: 'assets/3d/html/bacteriophage-3d.html',
    labels: ['Head (icosahedral capsid)', 'Viral DNA', 'Collar', 'Tail sheath', 'Base plate', 'Tail fibres'],
    keywords: 'bacteriophage virus vishanu capsid viral dna microbe class 11'
  }
];

window.OWLORA_BOARDS = {
  maharashtra: {
    key: 'maharashtra',
    name: 'SSC Board',
    shortLabel: 'Class 10 (SSC)',
    subjects: ['Science & Technology', 'Mathematics', 'Social Science (SST)', 'Hindi (कुमारभारती)', 'English (Kumarbharati)'],
    noteSubjects: [
      {
        id: 'science', badge: '२ भाग · २० प्रकरणे', tag: 'विज्ञान · SCIENCE',
        title: {
          english: 'Science & Technology (Part 1 & Part 2)',
          marathi: 'विज्ञान आणि तंत्रज्ञान (भाग १ आणि भाग २)',
          hindi: 'विज्ञान एवं प्रौद्योगिकी (भाग 1 व 2)'
        },
        desc: {
          english: 'Science Part 1 (Physics & Chemistry — 10 Ch) and Science Part 2 (Biology & Env — 10 Ch) separately.',
          marathi: 'इयत्ता १० वी मराठी माध्यम: विज्ञान भाग १ (१० प्रकरणे) आणि विज्ञान भाग २ (१० प्रकरणे) स्वतंत्र विभाग.',
          hindi: 'विज्ञान भाग 1 व भाग 2 के अलग-अलग अध्यायवार नोट्स।'
        },
        parts: [
          { id: 'p1', label: { english: 'Part 1 · Physics & Chemistry', marathi: 'विज्ञान भाग १ (भौतिक व रसायन)', hindi: 'विज्ञान भाग 1' } },
          { id: 'p2', label: { english: 'Part 2 · Biology & Environment', marathi: 'विज्ञान भाग २ (जीवशास्त्र व पर्यावरण)', hindi: 'विज्ञान भाग 2' } }
        ],
        chapters: {
          p1: window.OWLORA_MH_SCIENCE_P1 || [],
          p2: window.OWLORA_MH_SCIENCE_P2 || []
        }
      },
      {
        id: 'maths', badge: 'PART 1 & 2', tag: 'MATHS',
        title: { english: 'Mathematics (Algebra & Geometry)', marathi: 'गणित (बीजगणित आणि भूमिती)', hindi: 'गणित (बीजगणित व भूमिति)' },
        desc: { english: 'Linear equations, Quadratic equations, BPT, Circle theorems & formulas.', marathi: 'दोन चलांतील रेषीय समीकरणे, वर्गसमीकरणे, समरूपता व महत्त्वाची सूत्रे.', hindi: 'रैखिक समीकरण, द्विघात समीकरण, समरूपता व सूत्र।' },
        parts: [
          { id: 'alg', label: { english: 'Part 1 · Algebra', marathi: 'गणित भाग १ · बीजगणित', hindi: 'भाग 1 · बीजगणित' } },
          { id: 'geom', label: { english: 'Part 2 · Geometry & Formulas', marathi: 'गणित भाग २ · भूमिती व सूत्रे', hindi: 'भाग 2 · भूमिति व सूत्र' } }
        ],
        chapters: {
          alg: [
            { id: 'mh_m1_1', num: 'Ch 1', title: { english: 'Linear Equations in Two Variables', marathi: 'दोन चलांतील रेषीय समीकरणे', hindi: 'दो चरांक वाले रेखीय समीकरण' }, summary: { english: 'ax + by = c. Cramer’s Rule: x = Dx/D, y = Dy/D (D ≠ 0), determinant method & graphical solution.', marathi: 'ax + by = c, क्रेमरची पद्धती: x = Dx/D, y = Dy/D (D ≠ 0), निश्चयक आणि आलेख पद्धती.', hindi: 'क्रेमर पद्धति: x = Dx/D, y = Dy/D (D ≠ 0) एवं आलेख विधि।' } }
          ],
          geom: [
            { id: 'mh_m2_1', num: 'Ch 1–5', title: { english: 'Similarity, Pythagoras & Coordinate Geometry', marathi: 'समरूपता, पायथागोरस व निर्देशक भूमिती', hindi: 'समरूपता, पाइथागोरस व निर्देशांक' }, summary: { english: 'BPT AP/PB = AQ/QC, AC² = AB² + BC², Distance formula √((x2-x1)²+(y2-y1)²), Sin²θ + Cos²θ = 1.', marathi: 'प्रमाणाचे मूलभूत प्रमेय, पायथागोरस प्रमेय, अंतराचे सूत्र व त्रिकोणमिती सूत्रे.', hindi: 'समानुपात का मूलभूत प्रमेय, पाइथागोरस प्रमेय एवं दूरी सूत्र।' } }
          ]
        }
      },
      {
        id: 'sst', badge: 'HISTORY · GEO · POL', tag: 'SST',
        title: { english: 'Social Science (SST)', marathi: 'सामाजिक शास्त्र (इतिहास व भूगोल)', hindi: 'सामाजिक विज्ञान' },
        desc: { english: 'Historiography, Indian Heritage, Political Science & Geography.', marathi: 'इतिहासलेखन, राज्यशास्त्र आणि भूगोल प्रकरणे.', hindi: 'इतिहास, राजनीति शास्त्र एवं भूगोल।' },
        parts: [
          { id: 'hist', label: { english: 'History & Pol. Sci', marathi: 'इतिहास व राज्यशास्त्र', hindi: 'इतिहास व नागरिक' } },
          { id: 'geo', label: { english: 'Geography', marathi: 'भूगोल', hindi: 'भूगोल' } }
        ],
        chapters: {
          hist: [{ id: 'mh_ss_1', num: 'Ch 1', title: { english: 'Historiography & Applied History', marathi: 'इतिहासलेखन आणि उपयोजित इतिहास', hindi: 'इतिहास लेखन व उपयोजित इतिहास' }, summary: { english: 'Modern historiography, oral/written/material sources & cultural heritage preservation.', marathi: 'आधुनिक इतिहासलेखन परंपरा आणि सांस्कृतिक वारसा जतन.', hindi: 'आधुनिक इतिहास लेखन परंपरा एवं सांस्कृतिक विरासत संरक्षण।' } }],
          geo: [{ id: 'mh_ss_g1', num: 'Ch 2', title: { english: 'Location & Physiography', marathi: 'स्थान व विस्तार आणि प्राकृतिक रचना', hindi: 'स्थान एवं प्राकृतिक संरचना' }, summary: { english: 'Comparative study of hemispheres, rivers, climate & population.', marathi: 'भारत व ब्राझील तुलनात्मक स्थान, नद्या, हवामान व लोकसंख्या.', hindi: 'अक्षांश-देशांतर, नदियाँ, जलवायु एवं जनसंख्या।' } }]
        }
      },
      {
        id: 'hindi', badge: 'कुमारभारती', tag: 'HINDI',
        title: { english: 'Hindi (कुमारभारती)', marathi: 'हिंदी (कुमारभारती)', hindi: 'हिंदी (कुमारभारती)' },
        desc: { english: 'इकाई 1, इकाई 2 एवं व्याकरण-रचना.', marathi: 'पहिली व दुसरी घटक चाचणी व व्याकरण-रचना.', hindi: 'इकाई 1, इकाई 2 एवं परिशिष्ट व्याकरण।' },
        parts: [{ id: 'u1', label: { english: 'इकाई 1 व 2', marathi: 'इकाई 1 व 2', hindi: 'इकाई 1 व 2' } }],
        chapters: {
          u1: [{ id: 'mh_hi_1', num: 'पाठ 1', title: { english: 'भारत महिमा व उपयोजित लेखन', marathi: 'भारत महिमा व उपयोजित लेखन', hindi: 'भारत महिमा एवं पत्र/निबंध लेखन' }, summary: { english: 'जयशंकर प्रसाद काव्य सारांश एवं औपचारिक पत्र लेखन प्रारूप।', marathi: 'जयशंकर प्रसाद काव्य सारांश आणि औपचारिक पत्र लेखन नमुना.', hindi: 'काव्य भावार्थ तथा उपयोजित हिंदी लेखन।' } }]
        }
      },
      {
        id: 'english', badge: 'KUMARBHARATI', tag: 'ENGLISH',
        title: { english: 'English (Kumarbharati)', marathi: 'English (मराठी व इंग्रजी मार्गदर्शन)', hindi: 'English (Kumarbharati)' },
        desc: { english: 'Prose, Poems, Appreciation & Grammar Writing Skills.', marathi: 'गद्य, कविता रसग्रहण (Appreciation) आणि लेखन कौशल्य.', hindi: 'गद्य, कविता सराहना एवं व्याकरण कौशल।' },
        parts: [{ id: 'u1', label: { english: 'Units 1–5', marathi: 'Units 1–5', hindi: 'इकाई 1–5' } }],
        chapters: {
          u1: [{ id: 'mh_en_1', num: 'Unit 1.2', title: { english: "The Thief's Story & Poem Appreciation", marathi: "The Thief's Story आणि Poem Appreciation", hindi: "The Thief's Story व कविता रसग्रहण" }, summary: { english: 'Hari Singh & Anil character sketch; 5-mark board poem appreciation format.', marathi: 'हरि सिंग व अनिल व्यक्तिचित्रण आणि ५ गुणांचे कविता रसग्रहण.', hindi: 'हरि सिंह व अनिल चरित्र-चित्रण तथा कविता रसग्रहण प्रारूप।' } }]
        }
      }
    ],
    mindmaps: [
      { subjectId: 'science', chapterId: 'mh_s1_1', title: 'Gravitation Concept Tree', center: 'F = G·m₁·m₂ / r²', branches: ['Kepler Laws (Orbit, Area, T² ∝ r³)', 'g = 9.8 m/s² (0 at center)', 'Escape Velocity = 11.2 km/s'] },
      { subjectId: 'science', chapterId: 'mh_s1_2', title: 'Periodic Table Map', center: 'Modern Periodic Law', branches: ['7 Periods & 18 Groups', 'Valency & Atomic Radius Trends', 'Halogens, Noble Gases & Metals'] },
      { subjectId: 'maths', chapterId: 'mh_m1_1', title: 'Linear Equations Quick Map', center: 'ax + by = c', branches: ['Cramer Rule: Dx/D, Dy/D', 'Elimination & Substitution', 'Graphical Intersection Solution'] }
    ],
    audio: [
      { subjectId: 'science', chapterId: 'mh_s1_1', title: 'Ch 1: Gravitation Quick Audio Revision', duration: '02:15', desc: 'Newton Law, g on Moon & Escape Velocity audio recap.', script: 'Welcome to Gravitation Revision. Newton Universal Law states force is proportional to product of masses and inversely proportional to square of distance.' },
      { subjectId: 'science', chapterId: 'mh_s1_2', title: 'Ch 2: Modern Periodic Table Summary', duration: '02:10', desc: '7 periods, 18 groups & atomic radius trends.', script: 'Properties of elements are a periodic function of their atomic numbers. Across a period atomic radius decreases while electronegativity increases.' }
    ],
    pyqs: [
      { subjectId: 'science', chapterId: 'mh_s1_1', year: 'March 2024 · 2 Marks', subject: 'Science 1', q: 'Distinguish between Mass and Weight (any 2 points).', a: '1) Mass is amount of matter (scalar, kg); Weight is gravitational pull F=mg (vector, Newton). 2) Mass stays constant; Weight varies with g.' },
      { subjectId: 'science', chapterId: 'mh_s1_1', year: 'March 2023 · 3 Marks', subject: 'Science 1', q: 'State Kepler’s three laws of planetary motion.', a: '1) Orbit is an ellipse with Sun at one focus. 2) Radius vector sweeps equal areas in equal intervals. 3) T² ∝ r³.' }
    ],
    mcqs: [
      { subjectId: 'science', chapterId: 'mh_s1_1', q: 'What is the SI unit of Universal Gravitational Constant G?', options: ['N·m²/kg²', 'm/s²', 'Newton', 'kg·m/s'], ans: 0, exp: 'G = F·r²/(m₁·m₂) gives N·m²/kg².' },
      { subjectId: 'science', chapterId: 'mh_s1_2', q: 'Which halogen is liquid at room temperature?', options: ['Fluorine', 'Chlorine', 'Bromine', 'Iodine'], ans: 2, exp: 'Bromine (Br₂) is the only liquid non-metal at room temperature.' },
      { subjectId: 'science', chapterId: 'mh_s1_1', q: 'Value of g at the exact center of Earth is:', options: ['9.8 m/s²', '1.63 m/s²', 'Zero', 'Infinity'], ans: 2, exp: 'Gravitational pull cancels equally in all directions at center, so g = 0.' }
    ]
  },

  rajasthan: {
    key: 'rajasthan',
    name: 'Class 10 Board',
    shortLabel: 'Class 10 Study Portal',
    subjects: ['Science (विज्ञान)', 'Mathematics (गणित)', 'Social Science (सामाजिक विज्ञान)', 'Hindi (क्षितिज / कृतिका)', 'English (First Flight)'],
    noteSubjects: [
      {
        id: 'science', badge: '3 SECTIONS · 13 CH', tag: 'विज्ञान · SCIENCE',
        title: { english: 'Science (विज्ञान)', hindi: 'विज्ञान (Science)' },
        desc: { english: 'Chemistry (Ch 1–4), Biology (Ch 5–8) & Physics/Environment (Ch 9–13).', hindi: 'रसायन (Ch 1–4), जीव विज्ञान (Ch 5–8) व भौतिक विज्ञान (Ch 9–13)।' },
        parts: [
          { id: 'chem', label: { english: 'Chemistry (Ch 1–4)', hindi: 'रसायन (Ch 1–4)' } },
          { id: 'bio', label: { english: 'Biology (Ch 5–8)', hindi: 'जीव विज्ञान (Ch 5–8)' } },
          { id: 'phy', label: { english: 'Physics & Env (Ch 9–13)', hindi: 'भौतिक व पर्यावरण (9–13)' } }
        ],
        chapters: {
          chem: [
            { id: 'rb_sc_1', num: 'Ch 1', title: { english: 'Chemical Reactions and Equations', hindi: 'रासायनिक अभिक्रियाएँ एवं समीकरण' }, summary: { english: 'Law of Conservation of Mass, Combination, Decomposition, Displacement, Double Displacement & Redox Reactions (oxidation +O₂, reduction -O₂).', hindi: 'संतुलित रासायनिक समीकरण, संयोजन, वियोजन, विस्थापन, द्विविस्थापन, उपचयन-अपचयन (रेडॉक्स), संक्षारण व विकृतगंधिता।' } },
            { id: 'rb_sc_2', num: 'Ch 2', title: { english: 'Acids, Bases and Salts', hindi: 'अम्ल, क्षारक एवं लवण' }, summary: { english: 'Acids release H⁺ ions, bases release OH⁻ ions. pH scale 0–14, Bleaching Powder CaOCl₂, Baking Soda NaHCO₃, Plaster of Paris CaSO₄·½H₂O.', hindi: 'अम्ल H⁺ व क्षारक OH⁻ आयन देते हैं। pH स्केल (0–14), विरंजक चूर्ण (CaOCl₂), बेकिंग सोडा व प्लास्टर ऑफ पेरिस।' } },
            { id: 'rb_sc_3', num: 'Ch 3', title: { english: 'Metals and Non-metals', hindi: 'धातु एवं अधातु' }, summary: { english: 'Reactivity series, ionic compounds, roasting & calcination of ores, corrosion prevention & alloys.', hindi: 'सक्रियता श्रेणी, आयनिक बंध, अयस्क भर्जन व निस्तापन एवं यशदलेपन (Galvanisation)।' } },
            { id: 'rb_sc_4', num: 'Ch 4', title: { english: 'Carbon and Its Compounds', hindi: 'कार्बन एवं उसके यौगिक' }, summary: { english: 'Covalent bonding, catenation, homologous series, IUPAC nomenclature, Ethanol, Ethanoic acid & soap micelles.', hindi: 'सहसंयोजी आबंध, शृंखलन, समजातीय श्रेणी, एथेनॉल, एथेनॉइक अम्ल व साबुन मिसेल।' } }
          ],
          bio: [
            { id: 'rb_sc_5', num: 'Ch 5', title: { english: 'Life Processes', hindi: 'जैव प्रक्रम' }, summary: { english: 'Photosynthesis, human digestive tract, aerobic/anaerobic respiration, human heart double circulation, nephron excretion.', hindi: 'प्रकाश संश्लेषण, मानव पाचन, श्वसन, हृदय दोहरा परिसंचरण व वृक्काणु (Nephron) उत्सर्जन।' } },
            { id: 'rb_sc_6', num: 'Ch 6', title: { english: 'Control and Coordination', hindi: 'नियंत्रण एवं समन्वय' }, summary: { english: 'Neuron & reflex arc, human brain regions, plant tropisms/hormones & endocrine glands.', hindi: 'तंत्रिका कोशिका, प्रतिवर्ती चाप, मानव मस्तिष्क, पादप हार्मोन व अंतःस्रावी ग्रंथियाँ।' } },
            { id: 'rb_sc_7', num: 'Ch 7', title: { english: 'How Do Organisms Reproduce?', hindi: 'जीव जनन कैसे करते हैं?' }, summary: { english: 'Asexual reproduction modes, flower pollination & fertilisation, human reproduction & family health.', hindi: 'अलैंगिक जनन (विखंडन/मुकुलन), पुष्प में परागण-निषेचन व मानव जनन।' } },
            { id: 'rb_sc_8', num: 'Ch 8', title: { english: 'Heredity', hindi: 'आनुवंशिकता' }, summary: { english: 'Mendel pea experiments, monohybrid 3:1 & dihybrid 9:3:3:1 ratios, human sex determination (XX / XY).', hindi: 'मेंडल के मटर पर प्रयोग (3:1 व 9:3:3:1 अनुपात) एवं मानव में लिंग निर्धारण।' } }
          ],
          phy: [
            { id: 'rb_sc_9', num: 'Ch 9', title: { english: 'Light – Reflection and Refraction', hindi: 'प्रकाश – परावर्तन तथा अपवर्तन' }, summary: { english: 'Mirror 1/v+1/u=1/f, Lens 1/v-1/u=1/f, Snell law n = sin i / sin r, Power P = 1/f (Dioptre).', hindi: 'दर्पण व लेंस सूत्र, आवर्धन, स्नेल का नियम एवं लेंस क्षमता P = 1/f (डायोप्टर)।' } },
            { id: 'rb_sc_10', num: 'Ch 10', title: { english: 'Human Eye and Colourful World', hindi: 'मानव नेत्र तथा रंगबिरंगा संसार' }, summary: { english: 'Myopia & Hypermetropia lens fixes, prism dispersion (VIBGYOR), atmospheric refraction & Tyndall effect.', hindi: 'निकट व दूर दृष्टि दोष, प्रिज्म वर्ण-विक्षेपण, टिंडल प्रभाव व वायुमंडलीय अपवर्तन।' } },
            { id: 'rb_sc_11', num: 'Ch 11', title: { english: 'Electricity', hindi: 'विद्युत' }, summary: { english: 'Ohm Law V=IR, series R=R₁+R₂ & parallel 1/R=1/R₁+1/R₂, Joule heating H=I²Rt, Power P=VI.', hindi: 'ओम का नियम V=IR, श्रेणी व पार्श्व संयोजन, जूल तापन H=I²Rt व विद्युत शक्ति P=VI।' } },
            { id: 'rb_sc_12', num: 'Ch 12', title: { english: 'Magnetic Effects of Electric Current', hindi: 'विद्युत धारा के चुंबकीय प्रभाव' }, summary: { english: 'Magnetic field lines, Right-hand thumb rule, solenoid, Fleming left-hand rule & domestic earthing.', hindi: 'चुंबकीय क्षेत्र, दक्षिण-हस्त अंगुष्ठ नियम, फ्लेमिंग वामहस्त नियम व घरेलू परिपथ।' } },
            { id: 'rb_sc_13', num: 'Ch 13', title: { english: 'Our Environment', hindi: 'हमारा पर्यावरण' }, summary: { english: 'Food chains, 10% energy flow law, biological magnification & ozone layer protection.', hindi: 'पारितंत्र, 10% ऊर्जा प्रवाह नियम, जैव आवर्धन व ओज़ोन परत सुरक्षा।' } }
          ]
        }
      },
      {
        id: 'maths', badge: '14 CH + सूत्र', tag: 'गणित · MATHS',
        title: { english: 'Mathematics (गणित + सूत्र)', hindi: 'गणित (NCERT + सूत्र)' },
        desc: { english: 'Algebra, Geometry, Trigonometry, Mensuration, Statistics & Formulas.', hindi: 'बीजगणित, ज्यामिति, त्रिकोणमिति, क्षेत्रमिति, सांख्यिकी एवं सूत्र-पुस्तिका।' },
        parts: [
          { id: 'alg', label: { english: 'Algebra (Ch 1–5)', hindi: 'बीजगणित (Ch 1–5)' } },
          { id: 'geom', label: { english: 'Geometry & Trig (6–10)', hindi: 'ज्यामिति व त्रिकोणमिति' } },
          { id: 'mens', label: { english: 'Mensuration & Stats (11–14)', hindi: 'क्षेत्रमिति व सांख्यिकी' } },
          { id: 'formulas', label: { english: 'Formulas (सूत्र)', hindi: 'सूत्र (All Formulas)' } }
        ],
        chapters: {
          alg: [
            { id: 'rb_ma_1', num: 'Ch 1', title: { english: 'Real Numbers', hindi: 'वास्तविक संख्याएँ' }, summary: { english: 'Fundamental Theorem of Arithmetic, HCF(a,b)×LCM(a,b)=a×b, irrationality proofs (√2, √3).', hindi: 'अंकगणित की आधारभूत प्रमेय, HCF × LCM = संख्याओं का गुणनफल।' } },
            { id: 'rb_ma_2', num: 'Ch 2', title: { english: 'Polynomials', hindi: 'बहुपद' }, summary: { english: 'Zeroes & coefficients: α+β = -b/a, αβ = c/a; forming x² - (α+β)x + αβ.', hindi: 'शून्यकों का योग α+β = -b/a तथा गुणनफल αβ = c/a।' } },
            { id: 'rb_ma_3', num: 'Ch 3', title: { english: 'Pair of Linear Equations', hindi: 'दो चर वाले रैखिक समीकरण' }, summary: { english: 'Graphical, Substitution & Elimination methods; consistency ratios a₁/a₂, b₁/b₂, c₁/c₂.', hindi: 'प्रतिस्थापन, विलोपन व ग्राफ़ीय विधि तथा संगत/असंगत शर्तें।' } },
            { id: 'rb_ma_4', num: 'Ch 4', title: { english: 'Quadratic Equations', hindi: 'द्विघात समीकरण' }, summary: { english: 'ax²+bx+c=0; Sridharacharya formula x=(-b±√(b²-4ac))/2a; discriminant D=b²-4ac.', hindi: 'श्रीधराचार्य सूत्र: x = (-b ± √(b² - 4ac)) / 2a तथा विविक्तकर D = b² - 4ac।' } },
            { id: 'rb_ma_5', num: 'Ch 5', title: { english: 'Arithmetic Progressions', hindi: 'समांतर श्रेढ़ियाँ (AP)' }, summary: { english: 'nth term aₙ = a+(n-1)d; Sum Sₙ = (n/2)[2a+(n-1)d] = (n/2)(a+l).', hindi: 'nवाँ पद aₙ = a+(n-1)d तथा योग Sₙ = (n/2)[2a+(n-1)d]।' } }
          ],
          geom: [
            { id: 'rb_ma_6', num: 'Ch 6', title: { english: 'Triangles (Thales BPT)', hindi: 'त्रिभुज (थेल्स प्रमेय)' }, summary: { english: 'Basic Proportionality Theorem AD/DB = AE/EC; similarity criteria AAA, SAS, SSS.', hindi: 'यदि DE ∥ BC तो AD/DB = AE/EC (थेल्स प्रमेय) व समरूपता कसौटियाँ।' } },
            { id: 'rb_ma_7', num: 'Ch 7', title: { english: 'Coordinate Geometry', hindi: 'निर्देशांक ज्यामिति' }, summary: { english: 'Distance √((x₂-x₁)²+(y₂-y₁)²), Section formula & Midpoint ((x₁+x₂)/2, (y₁+y₂)/2).', hindi: 'दूरी सूत्र, विभाजन सूत्र (m₁x₂+m₂x₁)/(m₁+m₂) व मध्यबिंदु।' } },
            { id: 'rb_ma_8', num: 'Ch 8–9', title: { english: 'Trigonometry & Applications', hindi: 'त्रिकोणमिति व अनुप्रयोग' }, summary: { english: 'sin²θ+cos²θ=1, 1+tan²θ=sec²θ, 1+cot²θ=cosec²θ, angle of elevation & depression.', hindi: 'त्रिकोणमितीय सर्वसमिकाएँ, 0°–90° सारणी तथा ऊँचाई-दूरी प्रश्न।' } },
            { id: 'rb_ma_10', num: 'Ch 10', title: { english: 'Circles (Tangents)', hindi: 'वृत्त (स्पर्श रेखाएँ)' }, summary: { english: 'Tangent perpendicular to radius at contact point; external point tangents are equal.', hindi: 'त्रिज्या स्पर्श रेखा पर लंब होती है; बाह्य बिंदु से दोनों स्पर्श रेखाएँ बराबर।' } }
          ],
          mens: [
            { id: 'rb_ma_11', num: 'Ch 11–12', title: { english: 'Circle Areas & Surface Volumes', hindi: 'क्षेत्रफल व पृष्ठीय आयतन' }, summary: { english: 'Sector area (θ/360)πr², cylinder πr²h, cone ⅓πr²h, sphere 4/3 πr³.', hindi: 'त्रिज्यखंड (θ/360)πr², बेलन, शंकु, गोला व अर्धगोला के सूत्र।' } },
            { id: 'rb_ma_13', num: 'Ch 13–14', title: { english: 'Statistics & Probability', hindi: 'सांख्यिकी व प्रायिकता' }, summary: { english: 'Mean, Median = l+((n/2-cf)/f)×h, Mode = l+((f₁-f₀)/(2f₁-f₀-f₂))×h; P(E)+P(Ē)=1.', hindi: 'माध्य, माध्यक व बहुलक के वर्गीकृत सूत्र तथा प्रायिकता 0 ≤ P(E) ≤ 1।' } }
          ],
          formulas: [
            { id: 'rb_ma_f', num: 'सूत्र', title: { english: 'Complete Maths Formula Sheet', hindi: 'सम्पूर्ण गणित सूत्र-पुस्तिका' }, summary: { english: 'Sridharacharya (-b±√D)/2a · AP aₙ=a+(n-1)d · Distance √((x₂-x₁)²+(y₂-y₁)²) · sin²θ+cos²θ=1 · Median/Mode formulas.', hindi: 'श्रीधराचार्य (-b±√D)/2a · AP सूत्र · दूरी व विभाजन · sin²θ+cos²θ=1 · माध्यक/बहुलक।' } }
          ]
        }
      },
      window.OWLORA_RBSE_SST || {
        id: 'sst', badge: '4 BOOKS', tag: 'सामाजिक · SST',
        title: { english: 'Social Science (SST)', hindi: 'सामाजिक विज्ञान' },
        desc: { english: 'History, Geography, Political Science & Economics.', hindi: 'इतिहास, भूगोल, राजनीति विज्ञान व अर्थशास्त्र।' },
        parts: [
          { id: 'hist', label: { english: 'History', hindi: 'इतिहास' } },
          { id: 'geo', label: { english: 'Geography', hindi: 'भूगोल' } },
          { id: 'pol', label: { english: 'Political Science', hindi: 'राजनीति विज्ञान' } },
          { id: 'eco', label: { english: 'Economics', hindi: 'अर्थशास्त्र' } }
        ],
        chapters: {
          hist: [{ id: 'rb_ss_h1', num: 'Ch 1', title: { english: 'Nationalism in Europe', hindi: 'यूरोप में राष्ट्रवाद का उदय' }, summary: { english: '1789 French Revolution & European unification.', hindi: '1789 फ्रांसीसी क्रांति व एकीकरण।' } }]
        }
      },
      {
        id: 'hindi', badge: 'क्षितिज + कृतिका', tag: 'हिंदी',
        title: { english: 'Hindi (Kshitij-2 & Kritika-2)', hindi: 'हिंदी (क्षितिज भाग 2 व कृतिका)' },
        desc: { english: 'Class 10 Kshitij poetry/prose, Kritika & Vyakaran.', hindi: 'क्षितिज काव्य-गद्य, कृतिका भाग 2 एवं व्याकरण व निबंध।' },
        parts: [
          { id: 'kshitij', label: { english: 'Kshitij-2', hindi: 'क्षितिज भाग 2' } },
          { id: 'kritika', label: { english: 'Kritika & Vyakaran', hindi: 'कृतिका व व्याकरण' } }
        ],
        chapters: {
          kshitij: [{ id: 'rb_hi_1', num: 'काव्य/गद्य', title: { english: 'Surdas ke Pad & Netaji ka Chashma', hindi: 'सूरदास के पद व नेताजी का चश्मा' }, summary: { english: 'Bhramargeet verses devotion + Captain Chashmewale patriotism lesson.', hindi: 'भ्रमरगीत पद भावार्थ एवं स्वयं प्रकाश द्वारा रचित देशभक्ति पाठ।' } }],
          kritika: [{ id: 'rb_hi_k1', num: 'कृतिका', title: { english: 'Mata ka Anchal & Hindi Grammar', hindi: 'माता का अँचल व हिंदी व्याकरण' }, summary: { english: 'Shivpujan Sahay memoir + Sandhi, Samas, Letter & Essay templates.', hindi: 'शिवपूजन सहाय पाठ सारांश, संधि-समास, पत्र व निबंध प्रारूप।' } }]
        }
      },
      {
        id: 'english', badge: 'FIRST FLIGHT', tag: 'ENGLISH',
        title: { english: 'English (First Flight & Footprints)', hindi: 'English (First Flight व Footprints)' },
        desc: { english: 'Prose, poetry, supplementary reader & Grammar/Letters.', hindi: 'First Flight, Footprints Without Feet एवं व्याकरण।' },
        parts: [
          { id: 'ff', label: { english: 'First Flight', hindi: 'First Flight' } },
          { id: 'fp', label: { english: 'Footprints & Grammar', hindi: 'Footprints व Grammar' } }
        ],
        chapters: {
          ff: [{ id: 'rb_en_1', num: 'Ch 1–2', title: { english: 'A Letter to God & Nelson Mandela', hindi: 'A Letter to God व Nelson Mandela' }, summary: { english: 'Lencho faith & irony + Mandela twin obligations and courage.', hindi: 'Lencho विश्वास कथा तथा नेल्सन मंडेला स्वतंत्रता पाठ।' } }],
          fp: [{ id: 'rb_en_fp1', num: 'Grammar', title: { english: 'Triumph of Surgery & Grammar', hindi: 'Triumph of Surgery व Grammar' }, summary: { english: 'Tenses, Active-Passive, Narration, Framing Questions & Email/Letter format.', hindi: 'Tenses, Voice, Indirect Speech व ईमेल/पत्र प्रारूप।' } }]
        }
      }
    ],
    mindmaps: [
      { subjectId: 'maths', chapterId: 'rb_ma_4', title: 'Maths: द्विघात समीकरण', center: 'ax² + bx + c = 0', branches: ['श्रीधराचार्य सूत्र: (-b ± √D) / 2a', 'D > 0 → दो भिन्न वास्तविक मूल', 'D = 0 → समान वास्तविक मूल'] },
      { subjectId: 'science', chapterId: 'rb_sc_2', title: 'Science: अम्ल, क्षारक व लवण', center: 'pH स्केल (0–14)', branches: ['अम्ल: H⁺ आयन (नीला→लाल)', 'क्षारक: OH⁻ आयन (लाल→नीला)', 'POP: CaSO₄·½H₂O, जल pH = 7'] },
      { subjectId: 'science', chapterId: 'rb_sc_11', title: 'Science: विद्युत (Electricity)', center: 'ओम नियम V = I·R', branches: ['श्रेणी: R = R₁ + R₂', 'पार्श्व: 1/R = 1/R₁ + 1/R₂', 'तापन H = I²Rt, शक्ति P = VI'] }
    ],
    audio: [
      { subjectId: 'science', chapterId: 'rb_sc_1', title: 'Science Ch 1: रासायनिक अभिक्रियाएँ', duration: '02:30', desc: 'संयोजन, वियोजन व रेडॉक्स अभिक्रियाओं का हिंदी रिवीजन।', script: 'कक्षा 10 विज्ञान रिवीजन। जब दो पदार्थ मिलकर एकल उत्पाद बनाते हैं तो संयोजन अभिक्रिया होती है। ऑक्सीजन जुड़ना उपचयन तथा हटना अपचयन कहलाता है।' },
      { subjectId: 'maths', chapterId: 'rb_ma_4', title: 'Maths Ch 4: श्रीधराचार्य व AP सूत्र', duration: '02:15', desc: 'द्विघात समीकरण और समांतर श्रेढ़ी सूत्र ऑडियो।', script: 'गणित रिवीजन। द्विघात समीकरण का श्रीधराचार्य सूत्र है माइनस b प्लस माइनस अंडररूट b स्क्वेयर माइनस 4ac बटे 2a।' }
    ],
    pyqs: [
      { subjectId: 'science', chapterId: 'rb_sc_2', year: '2024 · 2 Marks', subject: 'Science Ch 2', q: 'विरंजक चूर्ण (Bleaching Powder) का रासायनिक सूत्र एवं दो उपयोग लिखिए।', a: 'सूत्र: CaOCl₂ (कैल्शियम ऑक्सीक्लोराइड)। उपयोग: 1) वस्त्र उद्योग विरंजन में, 2) पेयजल जीवाणुनाशन में।' },
      { subjectId: 'maths', chapterId: 'rb_ma_4', year: '2023 · 3 Marks', subject: 'Maths Ch 4', q: 'द्विघात समीकरण 2x² - 7x + 3 = 0 के मूल श्रीधराचार्य सूत्र से ज्ञात कीजिए।', a: 'a=2, b=-7, c=3 ⇒ D = (-7)² - 4(2)(3) = 25। x = (7 ± 5)/4 ⇒ x = 3 या x = 1/2।' }
    ],
    mcqs: [
      { subjectId: 'science', chapterId: 'rb_sc_2', q: 'शुद्ध जल (Pure Water) का pH मान कितना होता है?', options: ['0', '5', '7', '14'], ans: 2, exp: 'शुद्ध जल उदासीन होता है, इसलिए इसका pH मान 7 होता है।' },
      { subjectId: 'maths', chapterId: 'rb_ma_4', q: 'द्विघात समीकरण ax² + bx + c = 0 के मूल वास्तविक व समान होने की शर्त:', options: ['b² - 4ac > 0', 'b² - 4ac = 0', 'b² - 4ac < 0', 'a = 0'], ans: 1, exp: 'विविक्तकर D = b² - 4ac = 0 होने पर दोनों मूल वास्तविक व बराबर होते हैं।' },
      { subjectId: 'science', chapterId: 'rb_sc_9', q: 'लेंस की क्षमता (Power of Lens) का SI मात्रक क्या है?', options: ['मीटर', 'डायोप्टर (Dioptre)', 'वाट', 'जूल'], ans: 1, exp: 'लेंस की क्षमता P = 1/f का SI मात्रक डायोप्टर (D) होता है।' }
    ]
  }
};
