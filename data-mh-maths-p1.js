/* OWLORA MAHARASHTRA BOARD (SSC CLASS 10) — MATHEMATICS PART 1: ALGEBRA (MARATHI) */
window.OWLORA_MH_MATHS_P1 = [
  {
    id: 'mh_m1_1',
    num: 'प्रकरण १',
    bookLabel: {
      marathi: 'गणित भाग १ (बीजगणित) • प्रकरण १',
      english: 'Maths Part 1 (Algebra) • Chapter 1'
    },
    title: {
      marathi: 'दोन चलांतील रेषीय समीकरणे (Linear Equations in Two Variables)',
      english: 'Linear Equations in Two Variables'
    },
    summary: {
      marathi: 'सामान्य रूप ax + by + c = 0, सहगुणक समान व प्रतिस्थापन पद्धती, आलेख पद्धती, निश्चयक (ad − bc), क्रॅमरची पद्धत x = Dx/D, y = Dy/D (D ≠ 0), रूपांतरणीय समीकरणे व शाब्दिक उदाहरणे.',
      english: 'Standard form ax + by + c = 0, elimination & substitution, graphical method, determinant (ad − bc), Cramer’s rule x = Dx/D, y = Dy/D, reducible equations & applications.'
    },
    sections: {
      marathi: [
        {
          heading: '१.१ रेषीय समीकरणाची व्याख्या व सामान्य रूप',
          paragraphs: [
            'ज्या समीकरणामध्ये दोन चले वापरली जातात आणि चल असलेल्या प्रत्येक पदाची कोटी एक असते, त्या समीकरणाला दोन चलांतील रेषीय समीकरण म्हणतात.'
          ],
          bullets: [
            'सामान्य रूप (Standard Form): ax + by + c = 0. येथे a, b, c या वास्तव संख्या (Real Numbers) असून a ≠ 0 आणि b ≠ 0 असणे आवश्यक आहे.'
          ]
        },
        {
          heading: '१.२ एकसामयिक रेषीय समीकरणे सोडवण्याच्या पद्धती',
          paragraphs: [
            'जेव्हा दोन चलांतील दोन रेषीय समीकरणांचा एकाच वेळी विचार केला जातो, तेव्हा त्यांना एकसामयिक समीकरणे म्हणतात.'
          ],
          bullets: [
            '१. सहगुणक समान करून निरसन करण्याची पद्धत (Elimination Method): एका चलाचा सहगुणक समान करून समीकरणांची बेरीज किंवा वजाबाकी करून एका चलाचे निरसन केले जाते.',
            '२. एका चलाची किंमत दुसऱ्या चलाच्या रूपात ठेवून निरसन पद्धत (Substitution Method): एका समीकरणावरून x ची किंमत y च्या रूपात (किंवा y ची किंमत x च्या रूपात) शोधून ती दुसऱ्या समीकरणात ठेवली जाते.'
          ]
        },
        {
          heading: '१.३ एकसामयिक समीकरणांचा आलेख (Graphical Method)',
          bullets: [
            'दोन चलांतील प्रत्येक रेषीय समीकरणाचा आलेख ही एक सरळ रेषा असते.',
            'आलेख काढण्यासाठी प्रत्येक समीकरणाच्या किमान ३ ते ४ उकली (निर्देशांक जोड्या (x, y)) शोधल्या जातात.',
            'दोन्ही रेषा ज्या बिंदूत छेदतात, त्या बिंदूचे निर्देशक (x, y) ही त्या एकसामयिक समीकरणांची उकल असते.'
          ]
        },
        {
          heading: '१.४ निश्चयक आणि क्रॅमरची पद्धत (Determinant & Cramer\'s Rule)',
          paragraphs: [
            'दोन चलांतील एकसामयिक समीकरणे a₁x + b₁y = c₁ आणि a₂x + b₂y = c₂ सोडवण्यासाठी २ कोटीचा निश्चयक आणि क्रॅमरची पद्धत वापरली जाते.'
          ],
          table: {
            headers: ['घटक / निश्चयक', '२ × २ मांडणी', 'विस्तारित सूत्र'],
            rows: [
              ['सामान्य निश्चयक (कोटी २)', 'पंक्ती १: [ a   b ] | पंक्ती २: [ c   d ]', 'ad − bc'],
              ['D', 'पंक्ती १: [ a₁   b₁ ] | पंक्ती २: [ a₂   b₂ ]', 'a₁b₂ − a₂b₁'],
              ['Dx', 'पंक्ती १: [ c₁   b₁ ] | पंक्ती २: [ c₂   b₂ ]', 'c₁b₂ − c₂b₁'],
              ['Dy', 'पंक्ती १: [ a₁   c₁ ] | पंक्ती २: [ a₂   c₂ ]', 'a₁c₂ − c₂a₁']
            ]
          },
          afterParagraphs: [
            'क्रॅमरचे उकल सूत्र: x = Dx / D आणि y = Dy / D (येथे D ≠ 0 असणे आवश्यक आहे).'
          ]
        },
        {
          heading: '१.५ रेषीय समीकरणांत रूपांतर करण्याजोगी समीकरणे',
          paragraphs: [
            'काही समीकरणे थेट रेषीय नसतात (उदा. (a/x) + (b/y) = c). अशा वेळी (1/x) = m आणि (1/y) = n हे नवीन चले मानून प्रथम त्यांचे रेषीय समीकरणात रूपांतर केले जाते व नंतर मूळ चलांची उकल शोधली जाते.'
          ]
        },
        {
          heading: '१.६ शाब्दिक उदाहरणे (Applications / Word Problems)',
          bullets: [
            'वयविषयक उदाहरणे: आजचे वय x व y मानून दिलेल्या अटींनुसार समीकरणे तयार करणे.',
            'संख्या व अंकांवर आधारित उदाहरणे: एकक स्थानचा अंक y व दशक स्थानचा अंक x असल्यास मूळ संख्या = 10x + y आणि अंक अदलाबदल केल्यास नवीन संख्या = 10y + x.',
            'अंतर, वेग व वेळ आधारित उदाहरणे: वेळ = अंतर ÷ वेग.'
          ]
        }
      ]
    },
    callout: {
      marathi: 'बोर्ड परीक्षा टीप: क्रॅमरची पद्धत वापरताना आधी दोन्ही समीकरणे ax + by = c या स्वरूपात नीट लिहून घ्या, म्हणजे चिन्हांची (+ / −) चूक होणार नाही.',
      english: 'Board Tip: Before applying Cramer’s Rule, always arrange both equations cleanly in ax + by = c form so signs (+ / −) do not get swapped.'
    }
  },
  {
    id: 'mh_m1_2',
    num: 'प्रकरण २',
    bookLabel: {
      marathi: 'गणित भाग १ (बीजगणित) • प्रकरण २',
      english: 'Maths Part 1 (Algebra) • Chapter 2'
    },
    title: {
      marathi: 'वर्गसमीकरणे (Quadratic Equations)',
      english: 'Quadratic Equations'
    },
    summary: {
      marathi: 'सामान्य रूप ax² + bx + c = 0 (a ≠ 0), अवयव/पूर्ण वर्ग/सूत्र पद्धती, विवेचक Δ = b² − 4ac व मुळांचे स्वरूप, α + β = −b/a, α·β = c/a आणि उपयोजन.',
      english: 'Standard form ax² + bx + c = 0, factorization/completing square/formula method, discriminant Δ = b² − 4ac & nature of roots, α + β and αβ relations.'
    },
    sections: {
      marathi: [
        {
          heading: '२.१ वर्गसमीकरणाची व्याख्या व सामान्य रूप',
          paragraphs: [
            'ज्या एकाच चलातील समीकरणात सर्व पदांच्या घातांकांपैकी सर्वात मोठा घातांक २ असतो, त्या समीकरणास वर्गसमीकरण म्हणतात.'
          ],
          bullets: [
            'सामान्य रूप (Standard Form): ax² + bx + c = 0. येथे a, b, c या वास्तव संख्या असून a ≠ 0 असते.'
          ]
        },
        {
          heading: '२.२ वर्गसमीकरणे सोडवण्याच्या पद्धती',
          bullets: [
            '१. अवयव पद्धत (Factorization Method): ax² + bx + c = 0 मधील मध्यपद bx चे असे दोन भाग केले जातात की ज्यांची बेरीज b आणि गुणाकार a × c येतो.',
            '२. पूर्ण वर्ग पद्धत (Completing the Square Method): समीकरणातील पहिली दोन पदे पाहून त्याला पूर्ण वर्ग राशी बनवण्यासाठी तिसरे पद जोडले जाते. तिसरे पद = (½ × x चा सहगुणक)² (येथे x² चा सहगुणक १ असणे आवश्यक आहे).',
            '३. सूत्र पद्धत (Formula Method): x = (−b ± √(b² − 4ac)) / (2a)'
          ]
        },
        {
          heading: '२.३ विवेचक व मुळांचे स्वरूप (Discriminant & Nature of Roots)',
          paragraphs: [
            'वर्गसमीकरणाचा विवेचक (Discriminant, Δ) = b² − 4ac यावरून मुळांचे स्वरूप ठरवले जाते.'
          ],
          table: {
            headers: ['विवेचकाची किंमत (Δ = b² − 4ac)', 'मुळांचे स्वरूप'],
            rows: [
              ['Δ = 0', 'मुळे वास्तव व समान (Real and Equal) असतात.'],
              ['Δ > 0', 'मुळे वास्तव व असमान (Real and Unequal) असतात.'],
              ['Δ < 0', 'मुळे वास्तव संख्या नाहीत (Not Real) असतात.']
            ]
          }
        },
        {
          heading: '२.४ मुळे व सहगुणक यांतील संबंध (Relation between Roots and Coefficients)',
          paragraphs: [
            'जर ax² + bx + c = 0 या वर्गसमीकरणाची मुळे α आणि β असतील, तर:'
          ],
          bullets: [
            '१. मुळांची बेरीज: α + β = −b / a',
            '२. मुळांचा गुणाकार: α · β = c / a',
            'मुळे दिली असता वर्गसमीकरण मिळवण्याचे सूत्र: x² − (α + β)x + αβ = 0'
          ]
        },
        {
          heading: '२.५ वर्गसमीकरणांचे उपयोजन (Applications)',
          bullets: [
            'नैसर्गिक संख्यांवर आधारित उदाहरणे: दोन क्रमिक सम/विषम संख्या किंवा नैसर्गिक संख्या.',
            'क्षेत्रफळांवर आधारित उदाहरणे: आयत, काटकोन त्रिकोणाची भूमितीय उदाहरणे (पायथागोरस प्रमेयाचा वापर).'
          ]
        }
      ]
    },
    callout: {
      marathi: 'महत्त्वाचा सल्ला: सूत्राने गणित सोडवताना आधी b² − 4ac ची किंमत स्वतंत्रपणे काढून घ्या, नंतर सूत्रांत किंमत ठेवा.',
      english: 'Tip: Compute Δ = b² − 4ac separately before substituting into the quadratic formula to avoid arithmetic errors.'
    }
  },
  {
    id: 'mh_m1_3',
    num: 'प्रकरण ३',
    bookLabel: {
      marathi: 'गणित भाग १ (बीजगणित) • प्रकरण ३',
      english: 'Maths Part 1 (Algebra) • Chapter 3'
    },
    title: {
      marathi: 'अंकगणिती श्रेढी (Arithmetic Progression - AP)',
      english: 'Arithmetic Progression (AP)'
    },
    summary: {
      marathi: 'सामान्य फरक d = t(n+1) − t(n), n वे पद tₙ = a + (n − 1)d, पहिल्या n पदांची बेरीज Sₙ = (n/2)[2a + (n − 1)d] आणि Sₙ = (n/2)(t₁ + tₙ) व व्यावहारिक उपयोजने.',
      english: 'Common difference d, nth term tₙ = a + (n − 1)d, sum of first n terms Sₙ = (n/2)[2a + (n − 1)d], sum of first n natural numbers & applications.'
    },
    sections: {
      marathi: [
        {
          heading: '३.१ क्रमिका व अंकगणिती श्रेढीची व्याख्या',
          bullets: [
            'क्रमिका (Sequence): विशिष्ट नियमानुसार क्रमाने मांडलेल्या संख्यांच्या समूहाला क्रमिका म्हणतात.',
            'अंकगणिती श्रेढी (A.P.): ज्या क्रमिकेत कोणत्याही दोन लगतच्या पदांमधील सामान्य फरक (d) स्थिर असतो, त्या क्रमिकेला अंकगणिती श्रेढी म्हणतात. d = tₙ₊₁ − tₙ = स्थिरांक.',
            'जर d > 0 असेल, तर श्रेढी वाढती असते.',
            'जर d < 0 असेल, तर श्रेढी घटती असते.',
            'जर d = 0 असेल, तर श्रेढी स्थिर असते.'
          ]
        },
        {
          heading: '३.२ अंकगणिती श्रेढीचे n वे पद (nth Term of an A.P.)',
          paragraphs: [
            'पहिले पद a (म्हणजेच t₁) व सामान्य फरक d असलेल्या अंकगणिती श्रेढीचे n वे पद काढण्याचे सूत्र: tₙ = a + (n − 1)d.'
          ]
        },
        {
          heading: '३.३ अंकगणिती श्रेढीतील पहिल्या n पदांची बेरीज (Sum of First n Terms)',
          bullets: [
            'मुख्य सूत्र: Sₙ = (n / 2) × [2a + (n − 1)d]',
            'पहिले पद (t₁) व शेवटचे पद (tₙ) माहीत असतानाचे सूत्र: Sₙ = (n / 2) × (t₁ + tₙ)',
            'पहिल्या n नैसर्गिक संख्यांची बेरीज: Sₙ = n(n + 1) / 2'
          ]
        },
        {
          heading: '३.४ अंकगणिती श्रेढीचे उपयोजन (Applications)',
          bullets: [
            'दरमहा किंवा दररोज केली जाणारी बचत (उदा. पहिल्या दिवशी ₹१०, दुसऱ्या दिवशी ₹२०...).',
            'कर्जाच्या हप्त्यांची पुनर्रचना व परतफेड.',
            'एका रांगेत लावलेल्या झाडांची किंवा सभागृहातील खुर्च्यांची संख्या.'
          ]
        }
      ]
    },
    callout: {
      marathi: 'उदाहरण सोडवताना टिप: तीन क्रमिक पदे मानायची असल्यास (a − d, a, a + d) मानावीत, म्हणजे d कॅन्सल होऊन a सहज मिळतो.',
      english: 'Shortcut: Assume three consecutive terms in A.P. as (a − d), a, (a + d) so d cancels out when summing.'
    }
  },
  {
    id: 'mh_m1_4',
    num: 'प्रकरण ४',
    bookLabel: {
      marathi: 'गणित भाग १ (बीजगणित) • प्रकरण ४',
      english: 'Maths Part 1 (Algebra) • Chapter 4'
    },
    title: {
      marathi: 'अर्थनियोजन (Financial Planning)',
      english: 'Financial Planning (GST, Shares & Mutual Funds)'
    },
    summary: {
      marathi: 'GST = CGST + SGST, GSTIN (१५ अंकी), HSN/SAC, इनपुट टॅक्स क्रेडिट (ITC), शेअर बाजार MV व FV संबंध, लाभांश, १८% दलालीवरील GST व म्युच्युअल फंड NAV/SIP.',
      english: 'GST (CGST/SGST), 15-digit GSTIN, HSN/SAC, Input Tax Credit (ITC), shares FV vs MV, dividend, rate of return, 18% GST on brokerage, NAV & SIP.'
    },
    sections: {
      marathi: [
        {
          heading: '४.१ जीएसटी (GST - Goods and Services Tax)',
          paragraphs: [
            '१ जुलै २०१७ पासून भारतात एकात्मिक कर प्रणाली \'GST\' लागू झाली. वस्तू व सेवा कराचे दोन समान घटक असतात.'
          ],
          bullets: [
            'जीएसटीचे घटक: GST = CGST + SGST.',
            '१. CGST (Central GST): केंद्र सरकारला जाणारा कर.',
            '२. SGST (State GST): राज्य सरकारला जाणारा कर. CGST = SGST = ½ × GST.',
            'GSTIN (GST Identification Number): व्यापाऱ्याचा १५ अंकी अल्फा-न्यूमेरिक ओळख क्रमांक (उदा. 27AAAAA0000A1Z5 — प्रथम २ अंक राज्याचा कोड दर्शवतात, जसे २७ हा महाराष्ट्राचा कोड आहे).',
            'HSN कोड (Harmonized System of Nomenclature): वस्तूंच्या वर्गीकरणासाठीचा कोड.',
            'SAC कोड (Services Accounting Code): सेवांसाठीचा कोड.'
          ]
        },
        {
          heading: '४.२ व्यापारी साखळी आणि इनपुट टॅक्स क्रेडिट (ITC)',
          bullets: [
            'आऊटपुट टॅक्स (Output Tax): व्यापाऱ्याने विक्री करताना ग्राहकाकडून गोळा केलेला कर.',
            'इनपुट टॅक्स (Input Tax): व्यापाऱ्याने खरेदी करताना भरलेला कर.',
            'इनपुट टॅक्स क्रेडिट (ITC): देय जीएसटी भरताना खरेदीच्या वेळी भरलेला कर (Input Tax) वजा मिळतो, यालाच ITC म्हणतात. देय GST = आऊटपुट टॅक्स − ITC.'
          ]
        },
        {
          heading: '४.३ शेअर बाजार (Stock Market)',
          bullets: [
            'शेअर (Share): कंपनीच्या भांडवलाचा सर्वात लहान भाग.',
            'दर्शनी मूल्य (Face Value - FV): कंपनीने शेअर प्रमाणपत्रावर छापलेली किंमत.',
            'बाजार मूल्य (Market Value - MV): शेअर बाजारात ज्या किंमतीला शेअरची खरेदी-विक्री होते ती किंमत.'
          ],
          table: {
            headers: ['अट', 'बाजार मूल्य (MV) व दर्शनी मूल्य (FV) यांतील संबंध'],
            rows: [
              ['अधिमूल्य (Premium)', 'MV > FV (बाजार मूल्य = दर्शनी मूल्य + अधिमूल्य)'],
              ['सममूल्य (At Par)', 'MV = FV'],
              ['अवमूल्य / सवलत (Discount)', 'MV < FV (बाजार मूल्य = दर्शनी मूल्य − सवलत)']
            ]
          },
          afterParagraphs: [
            'महत्त्वाची सूत्रे: लाभांश (Dividend) हा नेहमी दर्शनी मूल्यावर (FV) दिला जातो. एकूण गुंतवणूक = शेअरची संख्या × बाजार मूल्य (MV). परताव्याचा दर (Rate of Return) = (मिळालेला एकूण लाभांश ÷ एकूण गुंतवणूक) × १००.'
          ]
        },
        {
          heading: '४.४ दलाली आणि दलालीवरील जीएसटी (Brokerage and GST on Brokerage)',
          bullets: [
            'शेअर खरेदी किंवा विक्री करताना दलालाला (Broker) दिली जाणारी फी म्हणजे दलाली. दलालीवर १८% जीएसटी लागू होतो.',
            'खरेदीच्या वेळी प्रति शेअर किंमत: MV + दलाली + दलालीवरील GST.',
            'विक्रीच्या वेळी प्रति शेअर मिळणारी रक्कम: MV − दलाली − दलालीवरील GST.'
          ]
        },
        {
          heading: '४.५ म्युच्युअल फंड (Mutual Fund)',
          bullets: [
            'NAV (Net Asset Value - निव्वळ मालमत्ता मूल्य): म्युच्युअल फंडाच्या एका युनिटची किंमत.',
            'SIP (Systematic Investment Plan): दरमहा किंवा ठराविक कालावधीत म्युच्युअल फंडात केली जाणारी शिस्तबद्ध गुंतवणूक.'
          ]
        }
      ]
    },
    callout: {
      marathi: 'लक्षात ठेवा: लाभांश नेहमी दर्शनी मूल्यावर (FV) मोजतात, तर दलाली ही नेहमी बाजार मूल्यावर (MV) मोजतात.',
      english: 'Key Rule: Dividend is always calculated on Face Value (FV), while Brokerage is always calculated on Market Value (MV).'
    }
  },
  {
    id: 'mh_m1_5',
    num: 'प्रकरण ५',
    bookLabel: {
      marathi: 'गणित भाग १ (बीजगणित) • प्रकरण ५',
      english: 'Maths Part 1 (Algebra) • Chapter 5'
    },
    title: {
      marathi: 'संभाव्यता (Probability)',
      english: 'Probability'
    },
    summary: {
      marathi: 'यादृच्छिक प्रयोग व निष्पत्ती, नाणी व फाशांचे नमुना अवकाश S व n(S), ५२ पत्त्यांचा कॅट (२६ लाल, २६ काळे, १२ चित्रयुक्त पत्ते), P(A) = n(A)/n(S) व 0 ≤ P(A) ≤ 1.',
      english: 'Random experiments, sample space S & n(S) for coins/dice/52 playing cards, event probability P(A) = n(A)/n(S) and 0 ≤ P(A) ≤ 1 rule.'
    },
    sections: {
      marathi: [
        {
          heading: '५.१ यादृच्छिक प्रयोग व निष्पत्ती',
          bullets: [
            'यादृच्छिक प्रयोग (Random Experiment): ज्या प्रयोगात सर्व संभाव्य फलित (Outcomes) आधीच माहीत असतात, पण त्यांपैकी कोणत्याच फलिताबद्दल निश्चित अंदाज बांधता येत नाही.',
            'निष्पत्ती (Outcome): यादृच्छिक प्रयोगाच्या फलिताला निष्पत्ती म्हणतात.'
          ]
        },
        {
          heading: '५.२ नमुना अवकाश (S) व नमुना घटक संख्या (n(S))',
          paragraphs: [
            'यादृच्छिक प्रयोगातील सर्व संभाव्य निष्पत्तींच्या संचाला नमुना अवकाश (S) म्हणतात.'
          ],
          bullets: [
            '१. एक नाणे फेकले असता: S = {H, T} ⇒ n(S) = 2',
            '२. दोन नाणी फेकली असता: S = {HH, HT, TH, TT} ⇒ n(S) = 4',
            '३. तीन नाणी फेकली असता: S = {HHH, HHT, HTH, HTT, THH, THT, TTH, TTT} ⇒ n(S) = 8',
            '४. एक फासा फेकला असता: S = {1, 2, 3, 4, 5, 6} ⇒ n(S) = 6',
            '५. दोन फासे फेकले असता: n(S) = 36',
            '६. ५२ पत्त्यांचा कॅट (Pack of 52 Cards): २६ लाल पत्ते (१३ बदाम + १३ चौकट), २६ काळे पत्ते (१३ इसपीक + १३ किलवर), चित्रयुक्त पत्ते (Face Cards): १२ (४ राजे, ४ राण्या, ४ गुलाम).'
          ]
        },
        {
          heading: '५.३ घटनेची संभाव्यता (Probability of an Event)',
          paragraphs: [
            'अपेक्षित निष्पत्तींच्या संचाला घटना (A) म्हणतात. घटनेची संभाव्यता काढण्याचे सूत्र: P(A) = n(A) / n(S).'
          ]
        },
        {
          heading: '५.४ संभाव्यतेचे महत्त्वाचे नियम',
          bullets: [
            'कोणत्याही घटनेची संभाव्यता ० ते १ च्या दरम्यान किंवा ०% ते १००% च्या दरम्यान असते: 0 ≤ P(A) ≤ 1 किंवा 0% ≤ P(A) ≤ 100%.',
            'संभाव्यता कधीही ऋण (Negative) नसते किंवा १ पेक्षा जास्त नसते.'
          ]
        }
      ]
    },
    callout: {
      marathi: 'परीक्षा टीप: ५२ पत्त्यांच्या गणितात राजा, राणी, गुलाम हे १२ चित्रयुक्त पत्ते (Face Cards) असतात; एक्का (Ace) हा चित्रयुक्त पत्ता नाही.',
      english: 'Exam Note: Only King, Queen & Jack count as Face Cards (12 total in a 52-card deck); Ace is not a face card.'
    }
  },
  {
    id: 'mh_m1_6',
    num: 'प्रकरण ६',
    bookLabel: {
      marathi: 'गणित भाग १ (बीजगणित) • प्रकरण ६',
      english: 'Maths Part 1 (Algebra) • Chapter 6'
    },
    title: {
      marathi: 'सांख्यिकी (Statistics)',
      english: 'Statistics'
    },
    summary: {
      marathi: 'मध्य काढण्याच्या तीन पद्धती (सरळ, गृहीत मध्य, मध्यप्रमाण विचलन), मध्यक (Median), बहुलक (Mode) सूत्रे व आयातालेख, वारंवारता बहुभुज, वृत्तलेख (Pie Chart θ).',
      english: 'Mean by Direct, Assumed Mean & Step Deviation methods, Median formula, Mode formula, Histogram (Kink), Frequency Polygon & Pie Chart central angle.'
    },
    sections: {
      marathi: [
        {
          heading: '६.१ केंद्रीय प्रवृत्तीची परिमाणे (Measures of Central Tendency)',
          bullets: [
            '१. मध्य (Mean - X̄): सर्व घटकांच्या मूल्यांची सरासरी.',
            '२. मध्यक (Median): दिलेली सामग्री चढत्या क्रमाने मांडल्यास मध्यभागी येणारे मूल्य.',
            '३. बहुलक (Mode): दिलेल्या सामग्रीत सर्वाधिक वारंवारता असलेले मूल्य.'
          ]
        },
        {
          heading: '६.२ मध्य (X̄) काढण्याच्या तीन पद्धती',
          bullets: [
            '१. सरळ पद्धत (Direct Method): X̄ = Σ(fᵢxᵢ) / N (जिथे N = Σfᵢ). येथे xᵢ = वर्गमध्य (Class Mark) = (खालची वर्गमर्यादा + वरची वर्गमर्यादा) ÷ 2 आणि fᵢ = वारंवारता.',
            '२. गृहीत मध्य पद्धत (Assumed Mean Method): X̄ = A + d̄, जिथे d̄ = Σ(fᵢdᵢ) / Σfᵢ आणि dᵢ = xᵢ − A (A = गृहीत धरलेला मध्य).',
            '३. मध्यप्रमाण विचलन पद्धत (Step Deviation Method): X̄ = A + ū · g, जिथे ū = Σ(fᵢuᵢ) / Σfᵢ, uᵢ = dᵢ / g = (xᵢ − A) / g (g = वर्गांतर / सामाईक अवयव).'
          ]
        },
        {
          heading: '६.३ मध्यक (Median) काढण्याचे सूत्र',
          paragraphs: [
            'सामग्रीचे वर्ग सलग (Continuous) केल्यानंतर: Median = L + [ ((N / 2) − cf) / f ] × h.'
          ],
          bullets: [
            'L: मध्यक वर्गाची खालची वर्गमर्यादा.',
            'N: एकूण वारंवारता (Σfᵢ).',
            'cf: मध्यक वर्गाच्या आधीच्या वर्गाची संचित वारंवारता.',
            'f: मध्यक वर्गाची वारंवारता.',
            'h: मध्यक वर्गाचे वर्गांतर.'
          ]
        },
        {
          heading: '६.४ बहुलक (Mode) काढण्याचे सूत्र',
          paragraphs: [
            'Mode = L + [ (f₁ − f₀) / (2f₁ − f₀ − f₂) ] × h.'
          ],
          bullets: [
            'L: बहुलक वर्गाची खालची वर्गमर्यादा.',
            'f₁: बहुलक वर्गाची वारंवारता (सर्वात मोठी वारंवारता).',
            'f₀: बहुलक वर्गाच्या आधीच्या वर्गाची वारंवारता.',
            'f₂: बहुलक वर्गाच्या नंतरच्या वर्गाची वारंवारता.',
            'h: बहुलक वर्गाचे वर्गांतर.'
          ]
        },
        {
          heading: '६.५ आलेखाद्वारे सांख्यिकीय माहितीचे सादरीकरण',
          bullets: [
            '१. आयातालेख (Histogram): X-अक्षावर सलग वर्ग आणि Y-अक्षावर वारंवारता घेऊन एकमेकांना लागून आयत काढले जातात. अपूर्ण वर्गांसाठी X-अक्षावर मुरुड रेषा (Kink) वापरली जाते.',
            '२. वारंवारता बहुभुज (Frequency Polygon): आयातालेखातील आयतांच्या वरील मध्यबिंदूंना जोडून किंवा वर्गमध्य (X-अक्ष) व वारंवारता (Y-अक्ष) बिंदू स्थापन करून रेषाखंडांनी जोडले जातात.',
            '३. वृत्तलेख (Pie Chart): वर्तुळाच्या केंद्राभोवती होणारा एकूण कोन ३६०° असतो. केंद्रीय कोन (θ) काढण्याचे सूत्र: θ = (घटकाचे मूल्य ÷ सामग्रीचे एकूण मूल्य) × ३६०°.'
          ]
        }
      ]
    },
    callout: {
      marathi: 'महत्त्वाची खात्री: मध्यक किंवा आयातालेख काढण्यापूर्वी दिलेले वर्ग "सलग (Continuous)" आहेत का तपासा; नसल्यास खालच्या मर्यादेतून ०.५ वजा करा व वरच्या मर्यादेत ०.५ मिळवा.',
      english: 'Important Check: Make classes continuous by subtracting 0.5 from lower limits and adding 0.5 to upper limits before finding Median, Mode, or drawing a Histogram.'
    }
  }
];
