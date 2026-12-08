/* OWLORA MAHARASHTRA BOARD (SSC CLASS 10) — ENGLISH MEDIUM NOTES FOR SCIENCE PART 1 & PART 2 */
(function () {
  function attachEnglish(list, map) {
    if (!Array.isArray(list)) return;
    list.forEach(function (ch) {
      if (ch && ch.id && map[ch.id] && ch.sections) {
        ch.sections.english = map[ch.id];
      }
    });
  }

  var SCI_P1_EN = {
    mh_s1_1: [
      { paragraphs: ['Gravitation is a universal attractive force acting between any two objects in the universe. Sir Isaac Newton discovered this force after observing an apple fall from a tree.'] },
      {
        heading: "1.1 Kepler's Laws of Planetary Motion",
        paragraphs: ['Johannes Kepler studied planetary orbits in detail and formulated three laws:'],
        bullets: [
          'First Law (Law of Orbits): The orbit of a planet is an ellipse with the Sun at one of the foci.',
          'Second Law (Law of Equal Areas): The line joining the planet and the Sun sweeps equal areas in equal intervals of time (planets move faster when closer to the Sun).',
          'Third Law (Law of Periods): The square of the orbital period of revolution (T²) is directly proportional to the cube of the mean distance from the Sun (r³): T² / r³ = K (constant).'
        ]
      },
      {
        heading: "1.2 Newton's Universal Law of Gravitation",
        paragraphs: [
          'Every object in the universe attracts every other object with a force directly proportional to the product of their masses and inversely proportional to the square of the distance between them: F = G · (m₁m₂ / d²).'
        ],
        bullets: [
          'Value of G: 6.67 × 10⁻¹¹ N·m²/kg² (first measured by Henry Cavendish).',
          'S.I. Unit: N·m²/kg².'
        ]
      },
      {
        heading: "1.3 Earth's Gravitational Acceleration (g)",
        paragraphs: ['Acceleration produced due to Earth\'s gravity: g = GM / R² (M = 6 × 10²⁴ kg, R = 6.4 × 10⁶ m).'],
        bullets: [
          'Average value on Earth\'s surface: g = 9.8 m/s².',
          'Surface variation: Highest at poles (9.832 m/s²), lowest at equator (9.78 m/s²).',
          'Height & Depth: g decreases with altitude and depth; at the centre of the Earth, g = 0.'
        ]
      },
      {
        heading: '1.4 Mass vs Weight',
        table: {
          headers: ['Property', 'Mass (m)', 'Weight (W)'],
          rows: [
            ['Definition', 'Amount of matter in an object.', 'Gravitational force acting on an object.'],
            ['Type', 'Scalar quantity.', 'Vector quantity.'],
            ['Formula', 'm (constant).', 'W = m × g.'],
            ['S.I. Unit', 'kilogram (kg).', 'newton (N).'],
            ['Variation', 'Same everywhere.', 'Changes from place to place as g changes.']
          ]
        }
      },
      {
        heading: '1.5 Free Fall & Escape Velocity',
        bullets: [
          'Free Fall: Motion under gravity alone (u = 0, a = g). True free fall occurs only in vacuum.',
          'Escape Velocity: v_esc = √(2GM / R) = √(2gR). Earth: 11.2 km/s; Moon: 2.37 km/s.',
          'Weightlessness: Astronauts float in a spacecraft because both they and the spacecraft are in continuous free fall toward Earth.'
        ]
      }
    ],
    mh_s1_2: [
      {
        heading: '2.1 History of Classification',
        bullets: [
          "Dobereiner's Triads (1817): Groups of 3 elements with similar properties where the middle element's atomic mass is the mean of the other two (e.g., Li, Na, K).",
          "Newlands' Law of Octaves (1866): Every 8th element had properties similar to the 1st when arranged by atomic mass (valid up to Calcium).",
          "Mendeleev's Periodic Table (1869–1872): Properties are a periodic function of atomic masses. Classified 63 elements into Groups and Periods; predicted Eka-boron (Sc), Eka-aluminium (Ga), and Eka-silicon (Ge)."
        ]
      },
      {
        heading: '2.2 Modern Periodic Table (Henry Moseley, 1913)',
        bullets: [
          'Modern Periodic Law: Properties of elements are a periodic function of their Atomic Numbers (Z).',
          'Structure: 7 Periods (horizontal) and 18 Groups (vertical).',
          'Blocks: s-block (Groups 1–2), p-block (Groups 13–18), d-block (Groups 3–12, Transition elements), f-block (Lanthanides & Actinides).'
        ]
      },
      {
        heading: '2.3 Periodic Trends',
        bullets: [
          'Valency: Same down a group; across a period increases 1 → 4 then decreases 4 → 0.',
          'Atomic Size: Decreases left to right across a period; increases down a group.',
          'Metallic Character: Decreases across a period; increases down a group.'
        ]
      }
    ],
    mh_s1_3: [
      {
        heading: '3.1 Types of Chemical Reactions',
        bullets: [
          '1. Combination: Two or more reactants form one product (2Mg + O₂ → 2MgO).',
          '2. Decomposition: One compound breaks into simpler substances (CaCO₃ → CaO + CO₂↑).',
          '3. Displacement: More reactive element displaces less reactive one (Fe + CuSO₄ → FeSO₄ + Cu).',
          '4. Double Displacement: Exchange of ions forming a precipitate (AgNO₃ + NaCl → AgCl↓ + NaNO₃).'
        ]
      },
      {
        heading: '3.2 Exothermic/Endothermic, Redox, Corrosion & Rancidity',
        bullets: [
          'Exothermic releases heat (CaO + H₂O → Ca(OH)₂ + Heat); Endothermic absorbs heat.',
          'Oxidation: Gain of O₂ or loss of H₂/electrons. Reduction: Gain of H₂/electrons or loss of O₂. Both together = Redox.',
          'Corrosion: Slow rusting of metals (Fe₂O₃·H₂O); prevented by galvanizing, painting, oiling.',
          'Rancidity: Oxidation of fats/oils; prevented by antioxidants and airtight containers.'
        ]
      }
    ],
    mh_s1_4: [
      {
        heading: '4.1 Heating Effect of Electric Current',
        bullets: [
          "Joule's Law: H = I²Rt (Heat depends on current squared, resistance, and time).",
          'Applications: Nichrome coil in heaters/irons, Tungsten filament in bulbs (~3400°C), low-melting lead-tin Fuse wire.'
        ]
      },
      {
        heading: '4.2 Magnetic Effect, Motor & Generator',
        bullets: [
          "Right-Hand Thumb Rule: Thumb = current direction, curled fingers = magnetic field lines.",
          "Fleming's Left-Hand Rule (Electric Motor): Forefinger = Magnetic field, Middle finger = Current, Thumb = Force/Motion.",
          "Electromagnetic Induction (Faraday) & Fleming's Right-Hand Rule (Generator): Thumb = Motion, Forefinger = Field, Middle finger = Induced current. India AC frequency = 50 Hz."
        ]
      }
    ],
    mh_s1_5: [
      {
        heading: '5.1 Latent Heat & Anomalous Behaviour of Water',
        bullets: [
          'Latent Heat of Fusion of ice = 80 cal/g; Latent Heat of Vaporization of water = 540 cal/g.',
          'Regelation: Ice melts under pressure and refreezes when pressure is removed.',
          'Anomalous Behaviour of Water: Water contracts from 0°C to 4°C and expands above 4°C; maximum density at 4°C (1 g/cm³). Demonstrated by Hope\'s apparatus; helps aquatic life survive under frozen lakes.'
        ]
      },
      {
        heading: '5.2 Humidity & Specific Heat Capacity',
        bullets: [
          'Dew Point: Temperature at which unsaturated air becomes saturated with water vapour.',
          'Specific Heat Capacity (c): Q = m · c · ΔT (Water c = 1 cal/g°C).'
        ]
      }
    ],
    mh_s1_6: [
      {
        heading: '6.1 Refraction of Light & Snell\'s Law',
        bullets: [
          'Refraction: Bending of light when passing obliquely from one transparent medium to another.',
          "Snell's Law: sin i / sin r = n (Refractive Index). Absolute refractive index n = c / v (Diamond ≈ 2.42)."
        ]
      },
      {
        heading: '6.2 Atmospheric Refraction & Dispersion',
        bullets: [
          'Twinkling of Stars: Continuous refraction through atmospheric layers of varying density.',
          'Dispersion: Splitting of white light into 7 colours (VIBGYOR) by a prism; Red bends least, Violet bends most.',
          'Rainbow: Combined effect of dispersion, refraction, and total internal reflection.'
        ]
      }
    ],
    mh_s1_7: [
      {
        heading: '7.1 Lenses & Formulas',
        bullets: [
          'Convex Lens (Converging) vs Concave Lens (Diverging).',
          'Lens Formula: 1/f = 1/v - 1/u | Magnification: M = h₂/h₁ = v/u | Power: P = 1/f (in m), Unit: Dioptre (D).'
        ]
      },
      {
        heading: '7.2 Defects of Vision',
        table: {
          headers: ['Defect', 'Cause', 'Correction'],
          rows: [
            ['Myopia (Near-sightedness)', 'Image forms in front of retina.', 'Concave lens'],
            ['Hypermetropia (Far-sightedness)', 'Image forms behind retina.', 'Convex lens'],
            ['Presbyopia', 'Weakening of ciliary muscles in old age.', 'Bifocal lens']
          ]
        }
      }
    ],
    mh_s1_8: [
      {
        heading: '8.1 Metallurgy & Reactivity Series',
        bullets: [
          'Reactivity Series: K > Na > Ca > Mg > Al > Zn > Fe > Pb > Cu > Ag > Au.',
          'Concentration of Ores: Hydraulic separation, Magnetic separation, Froth floatation (sulphide ores), Leaching.',
          'Extraction of Aluminium (from Bauxite Al₂O₃·2H₂O): Bayer/Hall process followed by electrolytic reduction in molten Cryolite (Na₃AlF₆) and Fluorspar (CaF₂).',
          'Corrosion Prevention: Galvanizing, Tinning, Anodizing, Electroplating, Alloying (Brass, Bronze, Stainless Steel).'
        ]
      }
    ],
    mh_s1_9: [
      {
        heading: '9.1 Carbon Compounds',
        bullets: [
          'Catenation & Tetravalency: Carbon forms 4 covalent bonds and long chains/rings.',
          'Hydrocarbons: Alkanes (CₙH₂ₙ₊₂, single bond), Alkenes (CₙH₂ₙ, double bond), Alkynes (CₙH₂ₙ₋₂, triple bond).',
          'Functional Groups: Alcohol (-OH), Aldehyde (-CHO), Ketone (-CO-), Carboxylic acid (-COOH).',
          'Reactions: Combustion, Oxidation, Addition (hydrogenation), Substitution, Esterification (Ethanoic acid + Ethanol → Ester + H₂O).'
        ]
      }
    ],
    mh_s1_10: [
      {
        heading: '10.1 Space Missions',
        bullets: [
          'Orbits: High Earth Orbit (>35,780 km), Medium Earth Orbit (2,000–35,780 km), Low Earth Orbit (180–2,000 km).',
          'ISRO Launch Vehicles: PSLV (4-stage) and GSLV.',
          'Indian Missions: Chandrayaan-1 (2008, water on Moon), Mangalyaan (2013, Mars), Chandrayaan-3 (2023, lunar south pole).'
        ]
      }
    ]
  };

  var SCI_P2_EN = {
    mh_s2_1: [
      {
        heading: '1.1 Heredity, Transcription, Translation & Translocation',
        bullets: [
          'Central Dogma: DNA → mRNA (Transcription) → Polypeptide/Protein (Translation) via tRNA & rRNA; ribosome moves along mRNA by one triplet codon (Translocation).',
          'Mutation: Sudden change in nucleotide sequence (e.g., Sickle cell anaemia).'
        ]
      },
      {
        heading: '1.2 Evolution & Evidences',
        bullets: [
          'Evidences: Morphological, Anatomical (homologous organs), Vestigial organs (appendix, wisdom teeth), Palaeontological (fossils & carbon-14 dating), Embryological.',
          'Darwin\'s Theory of Natural Selection & Lamarckism (use and disuse of organs).'
        ]
      }
    ],
    mh_s2_2: [
      {
        heading: '2.1 Cellular Respiration & ATP',
        bullets: [
          'Aerobic Respiration (with O₂): Glycolysis (cytoplasm) → Krebs Cycle (mitochondria) → Electron Transfer Chain = 38 ATP.',
          'Anaerobic Respiration (without O₂): Fermentation in yeast (alcohol) and muscle cells (lactic acid).'
        ]
      },
      {
        heading: '2.2 Cell Division: Mitosis vs Meiosis',
        bullets: [
          'Mitosis (somatic cells): 2 diploid (2n) daughter cells; growth & repair (Prophase, Metaphase, Anaphase, Telophase).',
          'Meiosis (germ cells): 4 haploid (n) gametes; genetic recombination via crossing over.'
        ]
      }
    ],
    mh_s2_3: [
      {
        heading: '3.1 Asexual vs Sexual Reproduction',
        bullets: [
          'Asexual: Binary fission (Amoeba), Multiple fission, Budding (Hydra/Yeast), Fragmentation (Spirogyra), Regeneration (Planaria), Spore formation.',
          'Sexual in Plants: Double fertilization in angiosperms (male gamete + egg = zygote; second male gamete + polar nuclei = endosperm).',
          'Human Reproduction: Menstrual cycle (~28 days), IVF, Surrogacy, Sperm bank.'
        ]
      }
    ],
    mh_s2_4: [
      {
        heading: '4.1 Ecosystem, Biodiversity & Conservation',
        bullets: [
          'Food Chain & Food Web: Producers → Primary/Secondary/Tertiary Consumers → Decomposers.',
          'Sacred Groves (Devrai): Forest patches conserved in the name of deities.',
          'Endangered Species Categories (IUCN): Endangered, Rare, Vulnerable, Indeterminate (e.g., Red Panda, Lion-tailed macaque).'
        ]
      }
    ],
    mh_s2_5: [
      {
        heading: '5.1 Green Energy Sources',
        bullets: [
          'Thermal & Nuclear Power: Steam turns turbine → generator; nuclear fission of U-235.',
          'Renewable / Green Energy: Hydroelectric, Wind, Solar Photovoltaic (DC → AC via inverter), Solar Thermal.'
        ]
      }
    ],
    mh_s2_6: [
      {
        heading: '6.1 Animal Classification (Non-Chordates & Chordates)',
        bullets: [
          'Non-Chordates: Porifera, Coelenterata/Cnidaria, Platyhelminthes, Aschelminthes, Annelida, Arthropoda (largest phylum), Mollusca, Echinodermata, Hemichordata.',
          'Chordates (Vertebrates): Cyclostomata, Pisces, Amphibia, Reptilia, Aves, Mammalia.'
        ]
      }
    ],
    mh_s2_7: [
      {
        heading: '7.1 Applied Microbiology',
        bullets: [
          'Dairy Products: Lactobacillus converts lactose to lactic acid (yoghurt, cheese, probiotics).',
          'Biofuels, Microbial Enzymes, Antibiotics (Penicillin) & Bioremediation (Pseudomonas cleans oil spills).'
        ]
      }
    ],
    mh_s2_8: [
      {
        heading: '8.1 Cell Biology & Biotechnology',
        bullets: [
          'Stem Cells: Embryonic & Adult stem cells used in regenerative therapy and organ transplants.',
          'Biotechnology Applications: Bt Cotton, Golden Rice, Biofertilizers, DNA Fingerprinting, Gene Therapy.'
        ]
      }
    ],
    mh_s2_9: [
      {
        heading: '9.1 Social Health',
        bullets: [
          'Factors affecting social health: Mental stress, addiction (tobacco, alcohol, drugs), cybercrimes, excessive mobile/gaming use.',
          'Stress Management: Laughter clubs, yoga, hobbies, open communication, counselling.'
        ]
      }
    ],
    mh_s2_10: [
      {
        heading: '10.1 Disaster Management',
        bullets: [
          'Types: Natural (earthquakes, floods, cyclones) and Man-made (fires, industrial accidents).',
          '3 Phases: Pre-disaster (preparedness), During disaster (rescue/first aid), Post-disaster (rehabilitation).',
          'NDRF (National Disaster Response Force) & First Aid (ABC: Airway, Breathing, Circulation).'
        ]
      }
    ]
  };

  attachEnglish(window.OWLORA_MH_SCIENCE_P1, SCI_P1_EN);
  attachEnglish(window.OWLORA_MH_SCIENCE_P2, SCI_P2_EN);
})();
