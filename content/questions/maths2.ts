import type { Question } from "./types";

// Original starter questions written for quo/tient. Topics follow ESAT Mathematics 2 (topics labelled M and MM).
export const maths2: Question[] = [
  {
    id: "m2-001",
    module: "Maths 2",
    difficulty: "core",
    prompt:
      "The quadratic $x^{2} - 5x + 6 = 0$ has roots $\\alpha$ and $\\beta$. What is $\\alpha^{2} + \\beta^{2}$?",
    options: ["11", "13", "19", "25"],
    correctOption: 1,
    explanation:
      "Factorise: $(x - 2)(x - 3) = 0$, so the roots are 2 and 3. Then $2^{2} + 3^{2} = 4 + 9 = 13$. Alternatively, $\\alpha + \\beta = 5$ and $\\alpha\\beta = 6$, so $\\alpha^{2} + \\beta^{2} = (\\alpha+\\beta)^{2} - 2\\alpha\\beta = 25 - 12 = 13$.",
  },
  {
    id: "m2-002",
    module: "Maths 2",
    difficulty: "foundation",
    prompt: "Let $f(x) = 2x + 3$ and $g(x) = x^{2}$. What is $f(g(2))$?",
    options: ["7", "11", "14", "17"],
    correctOption: 1,
    explanation:
      "Work from the inside out. $g(2) = 4$, then $f(4) = 2(4) + 3 = 11$.",
  },
  {
    id: "m2-003",
    module: "Maths 2",
    difficulty: "core",
    prompt:
      "Solve $\\sin\\theta = \\tfrac{1}{2}$ for $0^\\circ \\le \\theta < 360^\\circ$. What is the sum of the solutions?",
    options: ["90°", "180°", "210°", "360°"],
    correctOption: 1,
    explanation:
      "The principal value is $30^\\circ$. Sine is also positive in the second quadrant, giving $180^\\circ - 30^\\circ = 150^\\circ$. The sum is $30^\\circ + 150^\\circ = 180^\\circ$.",
  },
  {
    id: "m2-004",
    module: "Maths 2",
    difficulty: "core",
    prompt: "Let $f(x) = x^{3} - 3x^{2} + 2$. What is $f'(1)$?",
    options: ["-3", "0", "3", "6"],
    correctOption: 0,
    explanation:
      "Differentiate: $f'(x) = 3x^{2} - 6x$. Then $f'(1) = 3 - 6 = -3$.",
  },
  {
    id: "m2-005",
    module: "Maths 2",
    difficulty: "foundation",
    prompt: "Evaluate $\\displaystyle\\int_{0}^{2} 3x^{2}\\,dx$.",
    options: ["6", "8", "4", "12"],
    correctOption: 1,
    explanation:
      "Integrate: $\\int 3x^{2}\\,dx = x^{3} + C$. Then $\\left[x^{3}\\right]_{0}^{2} = 8 - 0 = 8$.",
  },
  {
    id: "m2-006",
    module: "Maths 2",
    difficulty: "core",
    prompt: "Evaluate $\\log_{3} 81 + \\log_{3} \\tfrac{1}{9}$.",
    options: ["2", "4", "6", "9"],
    correctOption: 0,
    explanation:
      "$\\log_{3} 81 = 4$ because $3^{4} = 81$. $\\log_{3} \\tfrac{1}{9} = -2$ because $3^{-2} = \\tfrac{1}{9}$. The sum is $4 - 2 = 2$.",
  },
  {
    id: "m2-007",
    module: "Maths 2",
    difficulty: "foundation",
    prompt: "Solve $2^{x+1} = 32$.",
    options: ["3", "4", "5", "16"],
    correctOption: 1,
    explanation:
      "Write $32 = 2^{5}$. Then $x + 1 = 5$, so $x = 4$.",
  },
  {
    id: "m2-008",
    module: "Maths 2",
    difficulty: "foundation",
    prompt: "An arithmetic sequence has first term 5 and common difference 3. What is the 20th term?",
    options: ["58", "60", "62", "65"],
    correctOption: 2,
    explanation:
      "Use $a_{n} = a_{1} + (n - 1)d$. So $a_{20} = 5 + 19 \\times 3 = 5 + 57 = 62$.",
  },
  {
    id: "m2-009",
    module: "Maths 2",
    difficulty: "core",
    prompt:
      "Two fair six-sided dice are rolled. What is the probability that the two scores add to 7?",
    options: ["$\\tfrac{1}{12}$", "$\\tfrac{1}{6}$", "$\\tfrac{7}{36}$", "$\\tfrac{1}{3}$"],
    correctOption: 1,
    explanation:
      "The outcomes that give 7 are (1,6), (2,5), (3,4), (4,3), (5,2) and (6,1): six of the 36 equally likely outcomes. So the probability is $\\tfrac{6}{36} = \\tfrac{1}{6}$.",
  },
  {
    id: "m2-010",
    module: "Maths 2",
    difficulty: "stretch",
    prompt: "What is the distance between the points $(1, 2)$ and $(4, 6)$?",
    options: ["5", "7", "$\\sqrt{7}$", "25"],
    correctOption: 0,
    explanation:
      "The horizontal difference is 3 and the vertical difference is 4. The distance is $\\sqrt{3^{2} + 4^{2}} = \\sqrt{25} = 5$.",
  },
  {
    id: "m2-011",
    module: "Maths 2",
    difficulty: "foundation",
    prompt: "The lines $y = 2x + 1$ and $x + y = 7$ intersect. What is the $y$-coordinate of the intersection?",
    options: ["3", "5", "7", "9"],
    correctOption: 1,
    explanation:
      "Substitute $y = 2x + 1$ into $x + y = 7$: $3x + 1 = 7$, so $x = 2$. Then $y = 2(2) + 1 = 5$. Check: $2 + 5 = 7$.",
  },
  {
    id: "m2-012",
    module: "Maths 2",
    difficulty: "core",
    prompt: "The equation $x^{2} - 6x + k = 0$ has exactly one repeated root. What is $k$?",
    options: ["3", "6", "9", "12"],
    correctOption: 2,
    explanation:
      "A repeated root means the discriminant is zero: $(-6)^{2} - 4k = 0$, so $36 = 4k$ and $k = 9$. Check: $x^{2} - 6x + 9 = (x - 3)^{2}$.",
  },
  {
    id: "m2-013",
    module: "Maths 2",
    difficulty: "core",
    prompt: "What is the remainder when $x^{3} - 2x + 5$ is divided by $x - 2$?",
    options: ["13", "9", "5", "7"],
    correctOption: 1,
    explanation:
      "By the remainder theorem, the remainder is $f(2) = 8 - 4 + 5 = 9$.",
  },
  {
    id: "m2-014",
    module: "Maths 2",
    difficulty: "foundation",
    prompt:
      "A right-angled triangle has hypotenuse 10 and one angle of $30^\\circ$. What is the length of the side opposite the $30^\\circ$ angle?",
    options: ["$5\\sqrt{3}$", "$5$", "$10\\sqrt{3}$", "$\\dfrac{10}{\\sqrt{3}}$"],
    correctOption: 1,
    explanation:
      "Opposite = hypotenuse × $\\sin 30^\\circ = 10 \\times \\tfrac{1}{2} = 5$.",
  },
  {
    id: "m2-015",
    module: "Maths 2",
    difficulty: "core",
    prompt: "The angle $\\theta$ is acute and $\\cos\\theta = \\tfrac{3}{5}$. What is $\\tan\\theta$?",
    options: ["$\\tfrac{3}{4}$", "$\\tfrac{4}{5}$", "$\\tfrac{4}{3}$", "$\\tfrac{5}{3}$"],
    correctOption: 2,
    explanation:
      "Use $\\sin^{2}\\theta + \\cos^{2}\\theta = 1$: $\\sin^{2}\\theta = 1 - \\tfrac{9}{25} = \\tfrac{16}{25}$, so $\\sin\\theta = \\tfrac{4}{5}$ for an acute angle. Then $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta} = \\dfrac{4/5}{3/5} = \\tfrac{4}{3}$. This is the 3, 4, 5 triangle.",
  },
  {
    id: "m2-016",
    module: "Maths 2",
    difficulty: "core",
    prompt:
      "Solve $2\\sin\\theta = \\sqrt{3}$ for $0^\\circ \\le \\theta < 360^\\circ$. What is the largest solution?",
    options: ["$60^\\circ$", "$120^\\circ$", "$240^\\circ$", "$300^\\circ$"],
    correctOption: 1,
    explanation:
      "Divide by 2: $\\sin\\theta = \\tfrac{\\sqrt{3}}{2}$. The principal value is $60^\\circ$, and sine is also positive in the second quadrant, giving $180^\\circ - 60^\\circ = 120^\\circ$. There are no others in the range, so the largest is $120^\\circ$.",
  },
  {
    id: "m2-017",
    module: "Maths 2",
    difficulty: "foundation",
    prompt: "Let $y = x^{4} - 3x$. What is $\\dfrac{dy}{dx}$ when $x = 2$?",
    options: ["13", "16", "29", "32"],
    correctOption: 2,
    explanation:
      "Differentiate: $\\dfrac{dy}{dx} = 4x^{3} - 3$. At $x = 2$: $4 \\times 8 - 3 = 29$.",
  },
  {
    id: "m2-018",
    module: "Maths 2",
    difficulty: "core",
    prompt: "The curve $y = x^{2} - 4x + 7$ has a minimum point. What is its $x$-coordinate?",
    options: ["$-2$", "$2$", "$4$", "$7$"],
    correctOption: 1,
    explanation:
      "Set the gradient to zero: $\\dfrac{dy}{dx} = 2x - 4 = 0$, so $x = 2$. It is a minimum because the $x^{2}$ coefficient is positive. Completing the square gives the same: $y = (x - 2)^{2} + 3$.",
  },
  {
    id: "m2-019",
    module: "Maths 2",
    difficulty: "core",
    prompt: "Evaluate $\\displaystyle\\int_{1}^{3} (2x + 1)\\,dx$.",
    options: ["8", "10", "12", "14"],
    correctOption: 1,
    explanation:
      "Integrate: $\\int (2x + 1)\\,dx = x^{2} + x$. Then $[x^{2} + x]_{1}^{3} = (9 + 3) - (1 + 1) = 10$.",
  },
  {
    id: "m2-020",
    module: "Maths 2",
    difficulty: "foundation",
    prompt: "What is the area between the curve $y = x^{2}$, the $x$-axis and the line $x = 3$, starting from $x = 0$?",
    options: ["6", "18", "27", "9"],
    correctOption: 3,
    explanation:
      "The area is $\\displaystyle\\int_{0}^{3} x^{2}\\,dx = \\left[\\dfrac{x^{3}}{3}\\right]_{0}^{3} = \\dfrac{27}{3} - 0 = 9$.",
  },
  {
    id: "m2-021",
    module: "Maths 2",
    difficulty: "core",
    prompt: "Given that $\\log_{10} 2 = a$, write $\\log_{10} 40$ in terms of $a$.",
    options: ["$a + 4$", "$2a + 1$", "$4a$", "$2a + 10$"],
    correctOption: 1,
    explanation:
      "Write $40 = 4 \\times 10 = 2^{2} \\times 10$. Then $\\log_{10} 40 = 2\\log_{10} 2 + \\log_{10} 10 = 2a + 1$.",
  },
  {
    id: "m2-022",
    module: "Maths 2",
    difficulty: "core",
    prompt: "Solve $9^{x} = 27$.",
    options: ["$3$", "$\\tfrac{2}{3}$", "$18$", "$\\tfrac{3}{2}$"],
    correctOption: 3,
    explanation:
      "Write both sides as powers of 3: $9^{x} = 3^{2x}$ and $27 = 3^{3}$. So $2x = 3$ and $x = \\tfrac{3}{2}$.",
  },
  {
    id: "m2-023",
    module: "Maths 2",
    difficulty: "core",
    prompt: "A geometric sequence begins $3, 6, 12, \\dots$ What is the sum of its first 6 terms?",
    options: ["96", "189", "192", "381"],
    correctOption: 1,
    explanation:
      "The first term is 3 and the common ratio is 2. The sum is $S_{6} = \\dfrac{3(2^{6} - 1)}{2 - 1} = 3 \\times 63 = 189$. Check by adding: $3 + 6 + 12 + 24 + 48 + 96 = 189$.",
  },
  {
    id: "m2-024",
    module: "Maths 2",
    difficulty: "core",
    prompt: "Find the sum of the arithmetic series $2 + 5 + 8 + \\dots + 29$.",
    options: ["145", "150", "155", "160"],
    correctOption: 2,
    explanation:
      "The last term is $29 = 2 + 3(n - 1)$, so $n = 10$. The sum is $\\dfrac{n}{2}(a + l) = 5 \\times (2 + 29) = 155$.",
  },
  {
    id: "m2-025",
    module: "Maths 2",
    difficulty: "foundation",
    prompt: "A sequence is defined by $u_{n+1} = 2u_{n} - 1$ with $u_{1} = 3$. What is $u_{4}$?",
    options: ["17", "15", "13", "33"],
    correctOption: 0,
    explanation:
      "Work term by term: $u_{2} = 2(3) - 1 = 5$, then $u_{3} = 2(5) - 1 = 9$, then $u_{4} = 2(9) - 1 = 17$.",
  },
  {
    id: "m2-026",
    module: "Maths 2",
    difficulty: "core",
    prompt:
      "A bag holds 3 red and 2 blue counters. Two are taken without replacement. What is the probability that both are red?",
    options: ["$\\tfrac{9}{25}$", "$\\tfrac{3}{10}$", "$\\tfrac{3}{5}$", "$\\tfrac{1}{4}$"],
    correctOption: 1,
    explanation:
      "The first is red with probability $\\tfrac{3}{5}$. With one red gone, the second is red with probability $\\tfrac{2}{4}$. Multiply: $\\tfrac{3}{5} \\times \\tfrac{2}{4} = \\tfrac{6}{20} = \\tfrac{3}{10}$. The value $\\tfrac{9}{25}$ would be for replacement.",
  },
  {
    id: "m2-027",
    module: "Maths 2",
    difficulty: "stretch",
    prompt:
      "Events $A$ and $B$ are independent, with $P(A) = 0.4$ and $P(B) = 0.5$. What is $P(A \\cup B)$?",
    options: ["0.2", "0.9", "0.7", "0.45"],
    correctOption: 2,
    explanation:
      "For independent events $P(A \\cap B) = 0.4 \\times 0.5 = 0.2$. Then $P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = 0.4 + 0.5 - 0.2 = 0.7$. Adding the two probabilities gives 0.9, which counts the overlap twice.",
  },
];
