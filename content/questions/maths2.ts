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
];
