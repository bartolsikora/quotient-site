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
  {
    id: "m1-011",
    module: "Maths 1",
    difficulty: "foundation",
    prompt: "Water flows into a tank at 1.5 litres per minute. How many minutes does it take to add 45 litres?",
    options: ["20 minutes", "30 minutes", "45 minutes", "67.5 minutes"],
    correctOption: 1,
    explanation:
      "Time = amount ÷ rate $= 45 \\div 1.5 = 30$ minutes. Check: $1.5 \\times 30 = 45$.",
  },
  {
    id: "m1-012",
    module: "Maths 1",
    difficulty: "core",
    prompt: "Convert $72\\,\\text{km h}^{-1}$ to $\\text{m s}^{-1}$.",
    options: [
      "$7.2\\,\\text{m s}^{-1}$",
      "$12\\,\\text{m s}^{-1}$",
      "$20\\,\\text{m s}^{-1}$",
      "$259.2\\,\\text{m s}^{-1}$",
    ],
    correctOption: 2,
    explanation:
      "72 km is 72 000 m and 1 hour is 3600 s. So $72\\,000 \\div 3600 = 20\\,\\text{m s}^{-1}$. A quick check: dividing km/h by 3.6 gives m/s.",
  },
  {
    id: "m1-013",
    module: "Maths 1",
    difficulty: "core",
    prompt: "A metal has density $8\\,\\text{g cm}^{-3}$. What is the mass of 0.5 litres of it? (1 litre = 1000 cm³.)",
    options: ["400 g", "4 g", "40 kg", "4 kg"],
    correctOption: 3,
    explanation:
      "0.5 litres is $500\\,\\text{cm}^{3}$. Mass = density × volume $= 8 \\times 500 = 4000$ g, which is 4 kg.",
  },
  {
    id: "m1-014",
    module: "Maths 1",
    difficulty: "foundation",
    prompt: "In a class the ratio of boys to girls is 4 : 5. There are 36 students. How many are girls?",
    options: ["16", "18", "20", "24"],
    correctOption: 2,
    explanation:
      "There are $4 + 5 = 9$ parts. One part is $36 \\div 9 = 4$ students. Girls are 5 parts: $5 \\times 4 = 20$.",
  },
  {
    id: "m1-015",
    module: "Maths 1",
    difficulty: "core",
    prompt: "After a 20% discount, a coat costs £60. What was its original price?",
    options: ["£72", "£75", "£80", "£90"],
    correctOption: 1,
    explanation:
      "A 20% discount leaves 80% of the original price. So $0.8 \\times P = 60$ and $P = 60 \\div 0.8 = 75$. Adding 20% of £60 to get £72 is a common mistake, because the 20% was taken from the original price, not from £60.",
  },
  {
    id: "m1-016",
    module: "Maths 1",
    difficulty: "foundation",
    prompt: "Simplify $\\dfrac{x^{5} \\times x^{-2}}{x^{4}}$.",
    options: ["$x^{3}$", "$x^{-3}$", "$x^{-1}$", "$x^{11}$"],
    correctOption: 2,
    explanation:
      "Add the powers on top: $5 + (-2) = 3$. Then subtract the power underneath: $3 - 4 = -1$. The answer is $x^{-1}$.",
  },
  {
    id: "m1-017",
    module: "Maths 1",
    difficulty: "core",
    prompt: "Evaluate $8^{-\\frac{2}{3}}$.",
    options: ["$-\\tfrac{16}{3}$", "$\\tfrac{1}{16}$", "$\\tfrac{1}{4}$", "$4$"],
    correctOption: 2,
    explanation:
      "Take the cube root first: $8^{\\frac{1}{3}} = 2$. Square it: $2^{2} = 4$. The negative power means a reciprocal, so $8^{-\\frac{2}{3}} = \\tfrac{1}{4}$.",
  },
  {
    id: "m1-018",
    module: "Maths 1",
    difficulty: "core",
    prompt: "Write $0.00045 \\times 2 \\times 10^{6}$ in standard form.",
    options: [
      "$9 \\times 10^{3}$",
      "$9 \\times 10^{-2}$",
      "$4.5 \\times 10^{2}$",
      "$9 \\times 10^{2}$",
    ],
    correctOption: 3,
    explanation:
      "Write $0.00045 = 4.5 \\times 10^{-4}$. Then $4.5 \\times 2 = 9$ and $10^{-4} \\times 10^{6} = 10^{2}$. The answer is $9 \\times 10^{2}$, which is 900.",
  },
  {
    id: "m1-019",
    module: "Maths 1",
    difficulty: "core",
    prompt: "Expand and simplify $(3 + \\sqrt{2})(3 - \\sqrt{2})$.",
    options: ["$11$", "$7$", "$9 - 2\\sqrt{2}$", "$9 + 2\\sqrt{2}$"],
    correctOption: 1,
    explanation:
      "This is a difference of two squares: $(a + b)(a - b) = a^{2} - b^{2}$. So the result is $3^{2} - (\\sqrt{2})^{2} = 9 - 2 = 7$.",
  },
  {
    id: "m1-020",
    module: "Maths 1",
    difficulty: "stretch",
    prompt:
      "The prime factorisation of $n$ is $2^{3} \\times 3 \\times 5^{2}$. How many positive factors does $n$ have?",
    options: ["10", "12", "24", "30"],
    correctOption: 2,
    explanation:
      "Each factor chooses a power of 2 from 0 to 3 (4 choices), a power of 3 from 0 to 1 (2 choices) and a power of 5 from 0 to 2 (3 choices). The total is $4 \\times 2 \\times 3 = 24$.",
  },
  {
    id: "m1-021",
    module: "Maths 1",
    difficulty: "foundation",
    prompt: "What is the lowest common multiple (LCM) of 18 and 24?",
    options: ["6", "72", "48", "432"],
    correctOption: 1,
    explanation:
      "$18 = 2 \\times 3^{2}$ and $24 = 2^{3} \\times 3$. The LCM takes the highest power of each prime: $2^{3} \\times 3^{2} = 72$.",
  },
  {
    id: "m1-022",
    module: "Maths 1",
    difficulty: "core",
    prompt: "Make $r$ the subject of $A = \\pi r^{2} h$, where $r > 0$.",
    options: [
      "$r = \\dfrac{A}{\\pi h}$",
      "$r = \\sqrt{A\\pi h}$",
      "$r = \\dfrac{A}{2\\pi h}$",
      "$r = \\sqrt{\\dfrac{A}{\\pi h}}$",
    ],
    correctOption: 3,
    explanation:
      "Divide both sides by $\\pi h$: $r^{2} = \\dfrac{A}{\\pi h}$. Then take the positive square root: $r = \\sqrt{\\dfrac{A}{\\pi h}}$.",
  },
  {
    id: "m1-023",
    module: "Maths 1",
    difficulty: "core",
    prompt: "Solve $\\dfrac{x + 1}{3} = \\dfrac{2x - 1}{4}$.",
    options: ["$x = \\tfrac{5}{2}$", "$x = \\tfrac{7}{2}$", "$x = 7$", "$x = -\\tfrac{7}{2}$"],
    correctOption: 1,
    explanation:
      "Multiply both sides by 12: $4(x + 1) = 3(2x - 1)$. Expand: $4x + 4 = 6x - 3$. Rearrange: $7 = 2x$, so $x = \\tfrac{7}{2}$.",
  },
  {
    id: "m1-024",
    module: "Maths 1",
    difficulty: "foundation",
    prompt: "Solve the simultaneous equations $x + y = 7$ and $2x - y = 5$. What is $x$?",
    options: ["2", "3", "4", "5"],
    correctOption: 2,
    explanation:
      "Add the two equations to remove $y$: $3x = 12$, so $x = 4$. Then $y = 3$. Check in the second equation: $2(4) - 3 = 5$.",
  },
  {
    id: "m1-025",
    module: "Maths 1",
    difficulty: "foundation",
    prompt: "What is the largest integer $x$ that satisfies $2x + 3 < 11$?",
    options: ["2", "3", "4", "8"],
    correctOption: 1,
    explanation:
      "Subtract 3: $2x < 8$. Divide by 2: $x < 4$. The inequality is strict, so 4 is not allowed and the largest integer is 3.",
  },
  {
    id: "m1-026",
    module: "Maths 1",
    difficulty: "core",
    prompt:
      "A rectangle has length 8 cm and width 5 cm, each correct to the nearest cm. What is the upper bound of its perimeter?",
    options: ["26 cm", "27 cm", "28 cm", "30 cm"],
    correctOption: 2,
    explanation:
      "The upper bound of each side is 0.5 cm more: 8.5 cm and 5.5 cm. The perimeter bound is $2(8.5 + 5.5) = 28$ cm.",
  },
  {
    id: "m1-027",
    module: "Maths 1",
    difficulty: "core",
    prompt:
      "The mass of a bag is 4.0 kg, correct to 1 decimal place. Which inequality gives the possible mass $m$?",
    options: [
      "$3.9 \\le m < 4.1$",
      "$3.95 \\le m < 4.05$",
      "$3.95 < m \\le 4.05$",
      "$3.99 \\le m < 4.01$",
    ],
    correctOption: 1,
    explanation:
      "Correct to 1 decimal place means within 0.05 of 4.0. Values from 3.95 up to, but not including, 4.05 round to 4.0. So $3.95 \\le m < 4.05$.",
  },
];
