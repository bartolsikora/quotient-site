import type { Question } from "./types";

// Original starter questions written for quo/tient. Topics follow ESAT Physics (topics labelled P and M).
export const physics: Question[] = [
  {
    id: "phy-001",
    module: "Physics",
    difficulty: "foundation",
    prompt:
      "A trolley starts from rest and accelerates uniformly at $4\\,\\text{m s}^{-2}$ for 5 s. How far does it travel?",
    options: ["20 m", "50 m", "100 m", "200 m"],
    correctOption: 1,
    explanation:
      "Use $s = ut + \\tfrac{1}{2}at^{2}$ with $u = 0$: $s = \\tfrac{1}{2}(4)(5)^{2} = 50$ m.",
  },
  {
    id: "phy-002",
    module: "Physics",
    difficulty: "core",
    prompt:
      "A 6 kg block is pushed with a force of 30 N. Friction opposes the motion with a force of 4 N. What is its acceleration?",
    options: [
      "$3.7\\,\\text{m s}^{-2}$",
      "$4.3\\,\\text{m s}^{-2}$",
      "$5.0\\,\\text{m s}^{-2}$",
      "$6.0\\,\\text{m s}^{-2}$",
    ],
    correctOption: 1,
    explanation:
      "The net force is $30 - 4 = 26$ N. By Newton's second law, $a = \\dfrac{F}{m} = \\dfrac{26}{6} = \\dfrac{13}{3} \\approx 4.3\\,\\text{m s}^{-2}$.",
  },
  {
    id: "phy-003",
    module: "Physics",
    difficulty: "foundation",
    prompt:
      "A 2 kg object is lifted vertically by 5 m. Taking $g = 10\\,\\text{m s}^{-2}$, what is its gain in gravitational potential energy?",
    options: ["20 J", "50 J", "100 J", "1000 J"],
    correctOption: 2,
    explanation:
      "The gain is $\\Delta E_{p} = mgh = 2 \\times 10 \\times 5 = 100$ J.",
  },
  {
    id: "phy-004",
    module: "Physics",
    difficulty: "foundation",
    prompt:
      "A $6\\,\\Omega$ resistor carries a current of $0.5$ A. What is the potential difference across it?",
    options: ["0.08 V", "3 V", "6 V", "12 V"],
    correctOption: 1,
    explanation:
      "Use Ohm's law: $V = IR = 0.5 \\times 6 = 3$ V.",
  },
  {
    id: "phy-005",
    module: "Physics",
    difficulty: "core",
    prompt:
      "Two $6\\,\\Omega$ resistors are connected in parallel. What is the combined resistance?",
    options: ["3 Ω", "6 Ω", "12 Ω", "36 Ω"],
    correctOption: 0,
    explanation:
      "For parallel resistors, $\\dfrac{1}{R} = \\dfrac{1}{6} + \\dfrac{1}{6} = \\dfrac{2}{6}$, so $R = 3\\,\\Omega$. Two equal resistors in parallel give half the resistance of one.",
  },
  {
    id: "phy-006",
    module: "Physics",
    difficulty: "foundation",
    prompt: "A block has mass 500 g and volume 250 cm³. What is its density?",
    options: [
      "$0.5\\,\\text{g cm}^{-3}$",
      "$2\\,\\text{g cm}^{-3}$",
      "$125\\,\\text{g cm}^{-3}$",
      "$250\\,\\text{g cm}^{-3}$",
    ],
    correctOption: 1,
    explanation:
      "Density is $\\rho = \\dfrac{m}{V} = \\dfrac{500}{250} = 2\\,\\text{g cm}^{-3}$. Here the units are already consistent (grams and cubic centimetres), so no conversion is needed.",
  },
  {
    id: "phy-007",
    module: "Physics",
    difficulty: "foundation",
    prompt: "A wave has a frequency of 50 Hz and a wavelength of 4 m. What is its speed?",
    options: [
      "$12.5\\,\\text{m s}^{-1}$",
      "$46\\,\\text{m s}^{-1}$",
      "$54\\,\\text{m s}^{-1}$",
      "$200\\,\\text{m s}^{-1}$",
    ],
    correctOption: 3,
    explanation:
      "Use $v = f\\lambda = 50 \\times 4 = 200\\,\\text{m s}^{-1}$.",
  },
  {
    id: "phy-008",
    module: "Physics",
    difficulty: "core",
    prompt: "A force of 600 N acts evenly over an area of $0.2\\,\\text{m}^{2}$. What is the pressure?",
    options: ["120 Pa", "300 Pa", "3000 Pa", "30 000 Pa"],
    correctOption: 2,
    explanation:
      "Use $p = \\dfrac{F}{A} = \\dfrac{600}{0.2} = 3000$ Pa. A small area produces a large pressure for the same force.",
  },
  {
    id: "phy-009",
    module: "Physics",
    difficulty: "stretch",
    prompt:
      "A 2 kg trolley moving at $3\\,\\text{m s}^{-1}$ collides with a stationary 1 kg trolley and sticks to it. What is their common speed afterwards?",
    options: [
      "$1\\,\\text{m s}^{-1}$",
      "$2\\,\\text{m s}^{-1}$",
      "$3\\,\\text{m s}^{-1}$",
      "$6\\,\\text{m s}^{-1}$",
    ],
    correctOption: 1,
    explanation:
      "Momentum is conserved. Before the collision: $2 \\times 3 = 6\\,\\text{kg m s}^{-1}$. After: $(2 + 1)v = 6$, so $v = 2\\,\\text{m s}^{-1}$.",
  },
  {
    id: "phy-010",
    module: "Physics",
    difficulty: "core",
    prompt:
      "A device runs at 12 V and draws a current of 2 A. How much energy does it transfer in 10 s?",
    options: ["6 J", "24 J", "120 J", "240 J"],
    correctOption: 3,
    explanation:
      "Power is $P = VI = 12 \\times 2 = 24$ W. Energy is $E = Pt = 24 \\times 10 = 240$ J.",
  },
];
