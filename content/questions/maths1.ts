import type { Question } from "./types";

// Original starter questions written for quo/tient. Topics follow ESAT Mathematics 1 (Appendix 1, topics labelled M).
export const maths1: Question[] = [
  {
    id: "m1-001",
    module: "Maths 1",
    difficulty: "foundation",
    prompt: "A car travels 150 km in 2 hours 30 minutes. What is its average speed?",
    options: ["50 km/h", "55 km/h", "60 km/h", "75 km/h"],
    correctOption: 2,
    explanation:
      "Convert the time first: 2 hours 30 minutes is 2.5 hours. Then speed = distance ÷ time = $150 \\div 2.5 = 60$ km/h. Check: $60 \\times 2.5 = 150$.",
  },
  {
    id: "m1-002",
    module: "Maths 1",
    difficulty: "foundation",
    prompt: "A price of £80 rises by 25%. The new price then falls by 25%. What is the final price?",
    options: ["£75", "£78", "£80", "£85"],
    correctOption: 0,
    explanation:
      "After the rise: $80 \\times 1.25 = 100$. After the fall: $100 \\times 0.75 = 75$. The two changes do not cancel, because the fall is taken from the higher price.",
  },
  {
    id: "m1-003",
    module: "Maths 1",
    difficulty: "core",
    prompt: "Work out $(3 \\times 10^{4}) \\times (4 \\times 10^{-2})$ and give the answer in standard form.",
    options: [
      "$1.2 \\times 10^{3}$",
      "$1.2 \\times 10^{2}$",
      "$7 \\times 10^{2}$",
      "$1.2 \\times 10^{-6}$",
    ],
    correctOption: 0,
    explanation:
      "Multiply the numbers: $3 \\times 4 = 12$. Add the powers: $4 + (-2) = 2$, giving $12 \\times 10^{2}$. Write $12 = 1.2 \\times 10$, so the answer is $1.2 \\times 10^{3}$.",
  },
  {
    id: "m1-004",
    module: "Maths 1",
    difficulty: "core",
    prompt: "Simplify $\\dfrac{6}{\\sqrt{3}}$.",
    options: ["$2\\sqrt{3}$", "$\\sqrt{3}$", "$3\\sqrt{2}$", "$6\\sqrt{3}$"],
    correctOption: 0,
    explanation:
      "Multiply the top and bottom by $\\sqrt{3}$: $\\dfrac{6\\sqrt{3}}{3} = 2\\sqrt{3}$.",
  },
  {
    id: "m1-005",
    module: "Maths 1",
    difficulty: "foundation",
    prompt: "What is the highest common factor (HCF) of 84 and 126?",
    options: ["6", "14", "21", "42"],
    correctOption: 3,
    explanation:
      "Write each as a product of primes: $84 = 2^{2} \\times 3 \\times 7$ and $126 = 2 \\times 3^{2} \\times 7$. The HCF takes the lowest power of each shared prime: $2 \\times 3 \\times 7 = 42$.",
  },
  {
    id: "m1-006",
    module: "Maths 1",
    difficulty: "core",
    prompt: "Work out $\\dfrac{(2^{3})^{2}}{2^{4}}$.",
    options: ["2", "4", "8", "16"],
    correctOption: 1,
    explanation:
      "$(2^{3})^{2} = 2^{6}$, so $\\dfrac{2^{6}}{2^{4}} = 2^{6-4} = 2^{2} = 4$.",
  },
  {
    id: "m1-007",
    module: "Maths 1",
    difficulty: "stretch",
    prompt:
      "A length is measured as 5.4 cm, correct to 1 decimal place. What is the smallest possible area of a square with this side length?",
    options: ["27.00 cm²", "28.62 cm²", "29.16 cm²", "29.20 cm²"],
    correctOption: 1,
    explanation:
      "The true side is at least 5.35 cm. The smallest area is $5.35^{2} = 28.6225$, which is 28.62 cm² to 2 decimal places. The value $5.4^{2} = 29.16$ is the area for the measured value, not the smallest possible.",
  },
  {
    id: "m1-008",
    module: "Maths 1",
    difficulty: "foundation",
    prompt: "£240 is shared between Ada and Ben in the ratio 3 : 5. How much does Ada receive?",
    options: ["£90", "£96", "£144", "£150"],
    correctOption: 0,
    explanation:
      "There are $3 + 5 = 8$ parts. One part is $240 \\div 8 = 30$. Ada receives $3 \\times 30 = 90$.",
  },
  {
    id: "m1-009",
    module: "Maths 1",
    difficulty: "foundation",
    prompt: "Solve $3(2x - 1) = x + 9$.",
    options: ["$x = 2.4$", "$x = 3$", "$x = 4$", "$x = 2.6$"],
    correctOption: 0,
    explanation:
      "Expand the bracket: $6x - 3 = x + 9$. Subtract $x$: $5x - 3 = 9$. Add 3: $5x = 12$, so $x = 2.4$.",
  },
  {
    id: "m1-010",
    module: "Maths 1",
    difficulty: "core",
    prompt:
      "£2000 is invested at 4% per year compound interest for 3 years. How much interest is earned?",
    options: ["£240.00", "£249.73", "£246.00", "£260.00"],
    correctOption: 1,
    explanation:
      "The amount is $2000 \\times 1.04^{3} = 2000 \\times 1.124864 = 2249.728$, so the interest is £249.73 to 2 decimal places. Simple interest would give £240.00, which is less because interest is not added to the balance each year.",
  },
];
