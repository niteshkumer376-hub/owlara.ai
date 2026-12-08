/* OWLORA MAHARASHTRA BOARD (SSC CLASS 10) — ENGLISH MEDIUM NOTES FOR HISTORY, POL. SCI & GEOGRAPHY */
(function () {
  function attachEnglish(list, map) {
    if (!Array.isArray(list)) return;
    list.forEach(function (ch) {
      if (ch && ch.id && map[ch.id] && ch.sections) {
        ch.sections.english = map[ch.id];
      }
    });
  }

  var HIST_EN = {
    mh_ss_h1: [
      {
        heading: '1.1 Modern Historiography',
        bullets: [
          'Four Characteristics: (1) Scientific method beginning with framing relevant questions, (2) Questions are anthropocentric (about past human actions), (3) Answers supported by reliable historical evidence, (4) Presents a graph of mankind\'s journey.',
          'Göttingen University (Germany, 1737): First university to have an independent department of history.'
        ]
      },
      {
        heading: '1.2 Notable Western Scholars',
        bullets: [
          'René Descartes (Discourse on the Method): Never accept anything as true until all grounds of doubt are excluded.',
          'Voltaire (Father of Modern Historiography): Emphasized social traditions, trade, economy, and agriculture alongside chronology.',
          'Georg Wilhelm Friedrich Hegel (Reason in History): Introduced Dialectics (thesis, antithesis, synthesis).',
          'Leopold von Ranké (The Secret of World History): Emphasized original documents and critical investigation.',
          'Karl Marx (Das Kapital): Class struggle theory — history is about living people and means of production.',
          'Annales School (France): Included climate, local people, agriculture, trade, and communication.',
          'Feminist Historiography (Simone de Beauvoir) & Michel Foucault (Archaeology of Knowledge).'
        ]
      }
    ],
    mh_ss_h2: [
      {
        heading: '2.1 Ancient & Medieval Indian Historiography',
        bullets: [
          'Oral traditions, inscriptions (Ashokan edicts), coins; Banabhatta (Harshacharit, 7th century); Kalhana (Rajatarangini, 12th century — scientific history of Kashmir).',
          'Medieval: Ziauddin Barani (Tarikh-i-Firuz Shahi), Babur (Tuzuk-i-Babari), Abul Fazl (Akbarnama), Maratha Bakhar literature (Sabhasad Bakhar, Bhausahebanchi Bakhar).'
        ]
      },
      {
        heading: '2.2 Modern Indian Schools',
        bullets: [
          'British Historians: James Mill (The History of British India), Grant Duff (A History of the Marathas), Mountstuart Elphinstone.',
          'Nationalistic: Vishnushastri Chiplunkar, V. D. Savarkar (1857 War of Independence), V. K. Rajwade (22 volumes of Maratha history sources).',
          'Marxist: D. D. Kosambi, Comrade S. A. Dange, Ram Sharan Sharma.',
          'Subaltern: Ranjit Guha, Mahatma Phule (Gulamgiri), Dr. B. R. Ambedkar (Who Were the Shudras?).',
          'Feminist: Tarabai Shinde (Stri-Purush Tulana, 1882), Pandita Ramabai (The High Caste Hindu Woman, 1888).'
        ]
      }
    ],
    mh_ss_h3: [
      {
        heading: '3.1 Applied / Public History & Heritage',
        bullets: [
          'Applied History: Study of how past history can be useful to people in the present and future.',
          'Tangible Heritage: Ancient sites, forts, monuments, coins, manuscripts.',
          'Intangible Heritage: Oral traditions, festivals, folk arts, traditional knowledge.',
          'UNESCO World Heritage Sites in Maharashtra: Ajanta-Ellora Caves, CSMT Mumbai, Kaas Plateau (Western Ghats).',
          'Careers: Museums & Archives, Tourism & Hospitality, Media & Entertainment, Heritage Conservation.'
        ]
      }
    ],
    mh_ss_h4: [
      {
        heading: '4.1 Visual & Performing Arts',
        bullets: [
          'Folk Art (spontaneous, traditional) vs Classical Art (rule-bound, trained).',
          'Painting: Bhimbetka cave paintings, Warli art, Chitrakathi of Pinguli (Konkan), Madhubani, Maratha style.',
          'Architecture: Nagara (North), Dravida (South), Bhumija/Hemadpanti (Maharashtra, e.g., Ambarnath), Indo-Gothic (CSMT, Mumbai University).'
        ]
      }
    ],
    mh_ss_h5: [
      {
        heading: '5.1 Newspapers, Radio & Television',
        bullets: [
          'Bengal Gazette (29 Jan 1780, James Augustus Hickey): First English newspaper in India.',
          'Darpan (6 Jan 1832, Balshastri Jambhekar — Father of Marathi Journalism; 6 Jan = Patrakar Din).',
          'Prabhakar (Bhau Mahajan), Dnyanoday (first picture in Marathi paper), Kesari & Maratha (1881, Tilak & Agarkar).',
          'Akashvani (AIR, 1927 IBC) & Doordarshan (15 Sep 1959 Delhi, 1 May 1972 Mumbai, 15 Aug 1982 Colour TV).'
        ]
      }
    ],
    mh_ss_h6: [
      {
        heading: '6.1 Folk Arts, Theatre & Cinema',
        bullets: [
          'Keertan (Sant Namdev), Bharud (Sant Eknath), Powada (heroic ballads), Tamasha.',
          'Marathi Theatre: Vishnudas Bhave (Sita Swayamvar, 1843 — Father of Marathi Theatre); Sangeet Natak (Kirloskar, Khadilkar, Gadkari).',
          'Indian Cinema: Dadasaheb Phalke (Raja Harishchandra, 1913 — Father of Indian Cinema); Baburao Painter.'
        ]
      }
    ],
    mh_ss_h7: [
      {
        heading: '7.1 Sports, Toys & Careers',
        bullets: [
          'Indoor (Chess, Carrom) & Outdoor (Indigenous: Kabaddi, Kho-Kho; International: Cricket, Hockey).',
          'Ancient Greek Olympics (Olympia).',
          'Toys & History: Mricchakatika (clay cart) by Shudraka; Indian ivory doll found at Pompeii (Italy) proving Indo-Roman trade.',
          'Careers: Sports journalism, commentary, coaching, refereeing, sports films.'
        ]
      }
    ],
    mh_ss_h8: [
      {
        heading: '8.1 Tourism & Famous Travellers',
        bullets: [
          'Travellers: Benjamin of Tudela, Marco Polo (13th c.), Ibn Battuta (14th c.), Thomas Cook (pioneer of commercial tourism — 600-person railway trip).',
          'Types: Religious, Historical, Cultural, Health, Agro, and Sports Tourism.',
          'Maharashtra Sites: Raigad, Pratapgad, Sindhudurg, Ajanta-Ellora, Mahabaleshwar, Tadoba.'
        ]
      }
    ],
    mh_ss_h9: [
      {
        heading: '9.1 Museums, Archives & Encyclopedias',
        bullets: [
          'Museums: Louvre (Paris, Mona Lisa), British Museum (London), Smithsonian (Washington DC), Indian Museum (Kolkata, 1841), CSMVS (Mumbai).',
          'Archives: National Archives of India (New Delhi — Asia\'s largest); Pune Archives (Modi script Maratha documents).',
          'Marathi Vishwakosh: Led by Tarkateerth Laxmanshastri Joshi.'
        ]
      }
    ]
  };

  var POL_EN = {
    mh_ss_p1: [
      {
        heading: '1.1 Democracy, Amendments & Judiciary',
        bullets: [
          '61st Constitutional Amendment (1989): Reduced voting age from 21 to 18 years.',
          '73rd & 74th Amendments (1992): Constitutional status to Panchayati Raj & Municipalities (Decentralization of Power) + 50% reservation for women in local bodies.',
          'Kesavananda Bharati Case (1973): Parliament cannot alter the Basic Structure of the Constitution.'
        ]
      }
    ],
    mh_ss_p2: [
      {
        heading: '2.1 Election Commission & Reforms',
        bullets: [
          'Article 324: Election Commission of India (1 Chief Election Commissioner + 2 Commissioners, appointed by President). First CEC: Sukumar Sen.',
          'Functions: Voter lists, election schedule, scrutiny of nominations, recognition of parties & symbols, Model Code of Conduct.',
          'First Voter: Shyam Saran Negi (25 Oct 1951). Reforms: EVM (1990s) & VVPAT.'
        ]
      }
    ],
    mh_ss_p3: [
      {
        heading: '3.1 Political Parties & Recognition Criteria',
        bullets: [
          'Party Systems: One-party (China), Two-party (USA, UK), Multi-party (India).',
          'National Party Criteria: 6% valid votes in 4+ states in Lok Sabha/Assembly elections + 4 MPs.',
          'Regional Party Criteria: 6% valid votes in State Assembly + at least 2 MLAs.'
        ]
      }
    ],
    mh_ss_p4: [
      {
        heading: '4.1 Major Social & Political Movements',
        bullets: [
          'Farmers Movement: Sharad Joshi (Shetkari Sanghatana), Mahendra Singh Tikait.',
          'Trade Union Movement: Narayan Meghaji Lokhande (Father of Indian Labour Movement).',
          'Environment Movement: Chipko Movement (Sunderlal Bahuguna), Rajendra Singh (Waterman of India — Tarun Bharat Sangh).',
          'Consumer Movement: Emerged after Consumer Protection Act (1986).'
        ]
      }
    ],
    mh_ss_p5: [
      {
        heading: '5.1 Challenges & Remedies',
        bullets: [
          'Challenges: Communalism & casteism, criminalization of politics, Naxalism, corruption.',
          'Remedies: Active citizen participation, electoral reforms, Right to Information (RTI Act 2005), political awareness among youth.'
        ]
      }
    ]
  };

  var GEO_EN = {
    mh_ss_g1: [
      {
        heading: '1.1 Field Visit Essentials',
        bullets: [
          'Items: Notebook, pen, map, compass, camera, sample bags, measuring tape, first-aid box.',
          'Report Structure: Introduction, Location & Route Map, Physiography & Climate, Human Life & Occupations, Environmental Issues, Conclusion.'
        ]
      }
    ],
    mh_ss_g2: [
      {
        heading: '2.1 India vs Brazil: Location & Extent',
        table: {
          headers: ['Feature', 'India', 'Brazil'],
          rows: [
            ['Hemisphere', 'Northern & Eastern (South Asia)', 'Mostly Southern, partly Northern (South America)'],
            ['Latitude', "8°4' N to 37°6' N", "5°15' N to 33°45' S"],
            ['Longitude', "68°7' E to 97°25' E", "34°45' W to 73°48' W"],
            ['Independence', '15 August 1947', '7 September 1822']
          ]
        }
      }
    ],
    mh_ss_g3: [
      {
        heading: '3.1 Physiography & Drainage',
        bullets: [
          'India: Himalayas, North Indian Plains, Peninsular Plateau, Coastal Plains, Islands (Andaman-Nicobar, Lakshadweep). Rivers: Ganga, Brahmaputra, Godavari, Krishna, Narmada.',
          'Brazil: Brazilian Highlands, Great Escarpment, Amazon Basin, Pantanal wetlands, Coastal Plains. Rivers: Amazon, Paraná, São Francisco.'
        ]
      }
    ],
    mh_ss_g4: [
      {
        heading: '4.1 Climate Comparison',
        bullets: [
          'India: Monsoon type climate; Tropic of Cancer passes through middle; Orographic rainfall from SW Monsoon.',
          'Brazil: Tropical climate in north (Amazon), temperate in south; Equator passes through north, Tropic of Capricorn through south; Drought Quadrilateral in NE.'
        ]
      }
    ],
    mh_ss_g5: [
      {
        heading: '5.1 Natural Vegetation & Wildlife',
        bullets: [
          'India: Evergreen, Deciduous (Teak), Thorny, Himalayan, Coastal (Sundarbans mangroves). Wildlife: Bengal Tiger, Asiatic Lion, One-horned Rhino.',
          'Brazil: Evergreen Amazon Rainforest ("Lungs of the World"), Savanna (Campos), Pantanal. Wildlife: Anaconda, Jaguar, Macaw, Pink Dolphin.'
        ]
      }
    ],
    mh_ss_g6: [
      {
        heading: '6.1 Population',
        bullets: [
          'India (2011 Census): ~121 crore (2nd largest), density 382 persons/sq km; high density in Northern Plains.',
          'Brazil (2010): ~19 crore (5th largest), density ~23 persons/sq km; concentrated in SE coastal belt (São Paulo, Rio).'
        ]
      }
    ],
    mh_ss_g7: [
      {
        heading: '7.1 Human Settlements',
        bullets: [
          'India: Nucleated settlements in fertile river plains; dispersed in hills/deserts.',
          'Brazil: Nucleated in SE coast (São Paulo); dispersed in Amazon basin due to dense forests.'
        ]
      }
    ],
    mh_ss_g8: [
      {
        heading: '8.1 Economy & Occupations',
        bullets: [
          'Both India and Brazil have Mixed Economies (developing countries).',
          'India: Higher share of population in Agriculture (Primary), growing IT/Services (Tertiary).',
          'Brazil: Major exporter of Coffee, Soybeans, Sugarcane, Iron ore; higher Tertiary GDP share.'
        ]
      }
    ],
    mh_ss_g9: [
      {
        heading: '9.1 Tourism, Transport & Communication',
        bullets: [
          'India: Dense railway & road network (Golden Quadrilateral); IST = GMT + 5:30 (82°30\' E).',
          'Brazil: Roadways dominate in SE; Amazon waterways; 4 time zones (main BRT = GMT - 3:00).'
        ]
      }
    ]
  };

  if (window.OWLORA_MH_SST) {
    attachEnglish(window.OWLORA_MH_SST.history, HIST_EN);
    attachEnglish(window.OWLORA_MH_SST.polsci, POL_EN);
  }
  attachEnglish(window.OWLORA_MH_GEO, GEO_EN);
})();
