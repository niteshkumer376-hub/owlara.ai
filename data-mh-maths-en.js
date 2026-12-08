/* OWLORA MAHARASHTRA BOARD (SSC CLASS 10) — ENGLISH MEDIUM NOTES FOR MATHS PART 1 & PART 2 */
(function () {
  function attachEnglish(list, map) {
    if (!Array.isArray(list)) return;
    list.forEach(function (ch) {
      if (ch && ch.id && map[ch.id] && ch.sections) {
        ch.sections.english = map[ch.id];
      }
    });
  }

  var MATHS_P1_EN = {
    mh_m1_1: [
      {
        heading: '1.1 Standard Form & Solving Methods',
        bullets: [
          'Standard Form: ax + by + c = 0 (where a, b, c are real numbers; a ≠ 0, b ≠ 0).',
          'Elimination Method: Equalize coefficients of one variable and add/subtract equations.',
          'Substitution Method: Express x in terms of y (or vice versa) and substitute into the other equation.',
          'Graphical Method: Each linear equation gives a straight line; the point of intersection (x, y) is the solution.'
        ]
      },
      {
        heading: "1.2 Determinant & Cramer's Rule",
        bullets: [
          'Determinant |a b / c d| = ad - bc.',
          "Cramer's Rule: For a₁x + b₁y = c₁ and a₂x + b₂y = c₂: D = a₁b₂ - a₂b₁, Dₓ = c₁b₂ - c₂b₁, Dᵧ = a₁c₂ - a₂c₁.",
          'Solution: x = Dₓ / D and y = Dᵧ / D (D ≠ 0).'
        ]
      }
    ],
    mh_m1_2: [
      {
        heading: '2.1 Standard Form & Roots',
        bullets: [
          'Standard Form: ax² + bx + c = 0 (a ≠ 0).',
          'Methods: Factorization, Completing the Square, and Formula Method: x = (-b ± √(b² - 4ac)) / 2a.'
        ]
      },
      {
        heading: '2.2 Nature of Roots & Vieta Relations',
        bullets: [
          'Discriminant Δ = b² - 4ac: If Δ = 0 (real & equal), Δ > 0 (real & unequal), Δ < 0 (not real).',
          'If α and β are roots: α + β = -b/a and α · β = c/a. Equation: x² - (α + β)x + αβ = 0.'
        ]
      }
    ],
    mh_m1_3: [
      {
        heading: '3.1 Arithmetic Progression (A.P.) Formulas',
        bullets: [
          'Common difference d = tₙ₊₁ - tₙ (constant).',
          'nth term: tₙ = a + (n - 1)d.',
          'Sum of first n terms: Sₙ = (n/2)[2a + (n - 1)d] = (n/2)(t₁ + tₙ).',
          'Three consecutive terms: a - d, a, a + d.'
        ]
      }
    ],
    mh_m1_4: [
      {
        heading: '4.1 GST & Shares / Mutual Funds',
        bullets: [
          'GST = CGST + SGST (each is half of total GST).',
          'GST Payable = Output Tax - ITC (Input Tax Credit).',
          'Shares: FV (Face Value) vs MV (Market Value). Dividend is always calculated on FV.',
          'Rate of Return (%) = (Total Dividend / Total Investment) × 100.'
        ]
      }
    ],
    mh_m1_5: [
      {
        heading: '5.1 Probability',
        bullets: [
          'Sample Space (S): Set of all possible outcomes (1 coin: 2, 2 coins: 4, 1 die: 6, 2 dice: 36, cards: 52).',
          'Formula: P(A) = n(A) / n(S), where 0 ≤ P(A) ≤ 1.'
        ]
      }
    ],
    mh_m1_6: [
      {
        heading: '6.1 Statistics',
        bullets: [
          'Mean (Direct): x̄ = Σ(fᵢxᵢ) / Σfᵢ | Assumed Mean: x̄ = A + (Σfᵢdᵢ / Σfᵢ).',
          'Median: L + [(N/2 - cf) / f] × h.',
          'Mode: L + [(f₁ - f₀) / (2f₁ - f₀ - f₂)] × h.',
          'Pie Diagram Central Angle: θ = (Component Value / Total Value) × 360°.'
        ]
      }
    ]
  };

  var MATHS_P2_EN = {
    mh_m2_1: [
      {
        heading: '1.1 Similarity & BPT',
        bullets: [
          'Ratio of areas of two triangles = ratio of products of their bases and heights.',
          'Basic Proportionality Theorem (BPT): If a line parallel to one side of a triangle intersects the other two sides, it divides them in the same ratio (AP/PB = AQ/QC).',
          'Tests of Similarity: AAA (or AA), SAS, SSS.',
          'Theorem of Areas of Similar Triangles: A(△ABC)/A(△PQR) = AB²/PQ² = BC²/QR² = AC²/PR².'
        ]
      }
    ],
    mh_m2_2: [
      {
        heading: '2.1 Pythagoras Theorem & Applications',
        bullets: [
          'Pythagoras Theorem: In a right-angled triangle, Hypotenuse² = Base² + Height².',
          '30°-60°-90° Triangle: Side opposite 30° = ½ × hypotenuse; side opposite 60° = (√3/2) × hypotenuse.',
          '45°-45°-90° Triangle: Each perpendicular side = (1/√2) × hypotenuse.',
          'Geometric Mean Theorem: QS² = PS × SR (altitude on hypotenuse).',
          'Apollonius Theorem: AB² + AC² = 2AM² + 2BM² (AM is median).'
        ]
      }
    ],
    mh_m2_3: [
      {
        heading: '3.1 Circle Theorems',
        bullets: [
          'Tangent Theorem: A tangent at any point of a circle is perpendicular to the radius through the point of contact.',
          'Tangent segments drawn from an external point to a circle are congruent.',
          'Inscribed Angle Theorem: Measure of an inscribed angle is half the measure of its intercepted arc.',
          'Cyclic Quadrilateral: Opposite angles are supplementary (sum = 180°).'
        ]
      }
    ],
    mh_m2_4: [
      {
        heading: '4.1 Geometric Constructions',
        bullets: [
          'Constructing similar triangles (with or without common vertex) using scale factor.',
          'Drawing tangents to a circle at a point on the circle (using centre or without centre) and from an external point.'
        ]
      }
    ],
    mh_m2_5: [
      {
        heading: '5.1 Coordinate Geometry Formulas',
        bullets: [
          'Distance Formula: d(A, B) = √[(x₂ - x₁)² + (y₂ - y₁)²].',
          'Section Formula: x = (mx₂ + nx₁)/(m + n), y = (my₂ + ny₁)/(m + n).',
          'Midpoint Formula: ((x₁ + x₂)/2, (y₁ + y₂)/2) | Centroid: ((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3).',
          'Slope of a line: m = (y₂ - y₁)/(x₂ - x₁) = tan θ.'
        ]
      }
    ],
    mh_m2_6: [
      {
        heading: '6.1 Trigonometric Identities',
        bullets: [
          'sin²θ + cos²θ = 1 | 1 + tan²θ = sec²θ | 1 + cot²θ = cosec²θ.',
          'Ratios: sin θ = Opp/Hyp, cos θ = Adj/Hyp, tan θ = Opp/Adj = sin θ / cos θ.',
          'Applications: Angle of Elevation & Angle of Depression.'
        ]
      }
    ],
    mh_m2_7: [
      {
        heading: '7.1 Mensuration Formulas',
        bullets: [
          'Cylinder: CSA = 2πrh, TSA = 2πr(r + h), Volume = πr²h.',
          'Cone: l² = r² + h², CSA = πrl, TSA = πr(r + l), Volume = ⅓πr²h.',
          'Sphere: Surface Area = 4πr², Volume = (4/3)πr³.',
          'Frustum of Cone: CSA = π(r₁ + r₂)l, Volume = ⅓πh(r₁² + r₂² + r₁r₂).',
          'Sector: Area = (θ/360) × πr², Arc length = (θ/360) × 2πr.'
        ]
      }
    ]
  };

  attachEnglish(window.OWLORA_MH_MATHS_P1, MATHS_P1_EN);
  attachEnglish(window.OWLORA_MH_MATHS_P2, MATHS_P2_EN);
})();
