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
  {
    id: "phy-011",
    module: "Physics",
    difficulty: "foundation",
    prompt:
      "A car slows uniformly from $20\\,\\text{m s}^{-1}$ to rest in 5 s. How far does it travel while slowing?",
    options: ["100 m", "25 m", "50 m", "200 m"],
    correctOption: 2,
    explanation:
      "For uniform acceleration the average speed is $\\tfrac{20 + 0}{2} = 10\\,\\text{m s}^{-1}$. Distance = average speed × time $= 10 \\times 5 = 50$ m.",
  },
  {
    id: "phy-012",
    module: "Physics",
    difficulty: "core",
    prompt:
      "A ball is thrown vertically upwards at $20\\,\\text{m s}^{-1}$. Taking $g = 10\\,\\text{m s}^{-2}$ and ignoring air resistance, what is its maximum height?",
    options: ["10 m", "20 m", "40 m", "80 m"],
    correctOption: 1,
    explanation:
      "At the top the speed is zero. Use $v^{2} = u^{2} + 2as$ with $a = -10$: $0 = 400 - 20s$, so $s = 20$ m.",
  },
  {
    id: "phy-013",
    module: "Physics",
    difficulty: "core",
    prompt:
      "A 0.2 kg ball hits a wall at $10\\,\\text{m s}^{-1}$ and rebounds at $6\\,\\text{m s}^{-1}$ in the opposite direction. What is the magnitude of its change in momentum?",
    options: [
      "$0.8\\,\\text{kg m s}^{-1}$",
      "$1.6\\,\\text{kg m s}^{-1}$",
      "$3.2\\,\\text{kg m s}^{-1}$",
      "$4.0\\,\\text{kg m s}^{-1}$",
    ],
    correctOption: 2,
    explanation:
      "Take the initial direction as positive. Initial momentum is $0.2 \\times 10 = 2$. Final momentum is $0.2 \\times (-6) = -1.2$. The change is $-1.2 - 2 = -3.2$, so its magnitude is $3.2\\,\\text{kg m s}^{-1}$. The reversal of direction is why the speeds add.",
  },
  {
    id: "phy-014",
    module: "Physics",
    difficulty: "core",
    prompt:
      "A 50 kg person stands in a lift that accelerates upwards at $2\\,\\text{m s}^{-2}$. Taking $g = 10\\,\\text{m s}^{-2}$, what is the force from the floor on the person?",
    options: ["500 N", "600 N", "400 N", "1000 N"],
    correctOption: 1,
    explanation:
      "The net upward force is $R - mg = ma$. So $R = m(g + a) = 50 \\times 12 = 600$ N. The person feels heavier because the floor must provide the weight and the extra force to accelerate upwards.",
  },
  {
    id: "phy-015",
    module: "Physics",
    difficulty: "foundation",
    prompt:
      "Two forces of 6 N and 8 N act on a point at right angles to each other. What is the size of the resultant force?",
    options: ["2 N", "14 N", "48 N", "10 N"],
    correctOption: 3,
    explanation:
      "The forces are at right angles, so use Pythagoras: $\\sqrt{6^{2} + 8^{2}} = \\sqrt{100} = 10$ N. Adding them to get 14 N would only be right if they acted in the same direction.",
  },
  {
    id: "phy-016",
    module: "Physics",
    difficulty: "foundation",
    prompt:
      "A spring obeys Hooke's law. A load of 4 N stretches it by 2 cm. What load stretches it by 5 cm?",
    options: ["4 N", "10 N", "8 N", "20 N"],
    correctOption: 1,
    explanation:
      "The force is proportional to the extension. The spring constant is $\\tfrac{4}{2} = 2\\,\\text{N cm}^{-1}$. For 5 cm the load is $2 \\times 5 = 10$ N.",
  },
  {
    id: "phy-017",
    module: "Physics",
    difficulty: "core",
    prompt:
      "A see-saw is pivoted at its middle. A 300 N child sits 2 m from the pivot. How far from the pivot must a 200 N child sit on the other side to balance it?",
    options: ["2 m", "4 m", "3 m", "1.5 m"],
    correctOption: 2,
    explanation:
      "Balance means equal moments about the pivot: $300 \\times 2 = 200 \\times d$. So $d = \\tfrac{600}{200} = 3$ m. The lighter child sits further out.",
  },
  {
    id: "phy-018",
    module: "Physics",
    difficulty: "core",
    prompt:
      "A ball is dropped from rest from a height of 20 m. Taking $g = 10\\,\\text{m s}^{-2}$ and ignoring air resistance, what is its speed just before it lands?",
    options: [
      "$10\\,\\text{m s}^{-1}$",
      "$20\\,\\text{m s}^{-1}$",
      "$40\\,\\text{m s}^{-1}$",
      "$200\\,\\text{m s}^{-1}$",
    ],
    correctOption: 1,
    explanation:
      "Potential energy lost equals kinetic energy gained: $mgh = \\tfrac{1}{2}mv^{2}$. The mass cancels, so $v^{2} = 2gh = 2 \\times 10 \\times 20 = 400$ and $v = 20\\,\\text{m s}^{-1}$.",
  },
  {
    id: "phy-019",
    module: "Physics",
    difficulty: "core",
    prompt:
      "A motor lifts a 50 kg load through 4 m at constant speed in 10 s. Taking $g = 10\\,\\text{m s}^{-2}$, what is the useful power of the motor?",
    options: ["2000 W", "500 W", "200 W", "20 W"],
    correctOption: 2,
    explanation:
      "Work done = gain in potential energy $= mgh = 50 \\times 10 \\times 4 = 2000$ J. Power = work ÷ time $= 2000 \\div 10 = 200$ W.",
  },
  {
    id: "phy-020",
    module: "Physics",
    difficulty: "foundation",
    prompt: "What is the kinetic energy of a 2 kg object moving at $3\\,\\text{m s}^{-1}$?",
    options: ["6 J", "18 J", "12 J", "9 J"],
    correctOption: 3,
    explanation:
      "Use $E_{k} = \\tfrac{1}{2}mv^{2} = \\tfrac{1}{2} \\times 2 \\times 3^{2} = 9$ J. Remember that the speed is squared before multiplying.",
  },
  {
    id: "phy-021",
    module: "Physics",
    difficulty: "foundation",
    prompt:
      "A 12 V battery is connected in series with resistors of $4\\,\\Omega$ and $8\\,\\Omega$. What current flows?",
    options: ["3 A", "2 A", "1 A", "0.5 A"],
    correctOption: 2,
    explanation:
      "In series the resistances add: $4 + 8 = 12\\,\\Omega$. Then $I = \\dfrac{V}{R} = \\dfrac{12}{12} = 1$ A.",
  },
  {
    id: "phy-022",
    module: "Physics",
    difficulty: "foundation",
    prompt: "A heater runs from a 230 V supply and draws a current of 10 A. What is its power?",
    options: ["23 W", "230 W", "2300 W", "23 000 W"],
    correctOption: 2,
    explanation:
      "Use $P = VI = 230 \\times 10 = 2300$ W.",
  },
  {
    id: "phy-023",
    module: "Physics",
    difficulty: "core",
    prompt: "A $3\\,\\Omega$ resistor and a $6\\,\\Omega$ resistor are connected in parallel. What is the combined resistance?",
    options: ["$4.5\\,\\Omega$", "$2\\,\\Omega$", "$9\\,\\Omega$", "$18\\,\\Omega$"],
    correctOption: 1,
    explanation:
      "$\\dfrac{1}{R} = \\dfrac{1}{3} + \\dfrac{1}{6} = \\dfrac{2}{6} + \\dfrac{1}{6} = \\dfrac{1}{2}$, so $R = 2\\,\\Omega$. The combined resistance is always smaller than the smallest resistor.",
  },
  {
    id: "phy-024",
    module: "Physics",
    difficulty: "core",
    prompt:
      "Light of frequency $5 \\times 10^{14}\\,\\text{Hz}$ travels at $3 \\times 10^{8}\\,\\text{m s}^{-1}$. What is its wavelength?",
    options: [
      "$1.5 \\times 10^{23}\\,\\text{m}$",
      "$1.7 \\times 10^{6}\\,\\text{m}$",
      "$6 \\times 10^{6}\\,\\text{m}$",
      "$6 \\times 10^{-7}\\,\\text{m}$",
    ],
    correctOption: 3,
    explanation:
      "Use $\\lambda = \\dfrac{v}{f} = \\dfrac{3 \\times 10^{8}}{5 \\times 10^{14}} = 0.6 \\times 10^{-6} = 6 \\times 10^{-7}$ m, which is 600 nm.",
  },
  {
    id: "phy-025",
    module: "Physics",
    difficulty: "foundation",
    prompt: "A wave has a period of 0.04 s. What is its frequency?",
    options: ["0.04 Hz", "4 Hz", "25 Hz", "250 Hz"],
    correctOption: 2,
    explanation:
      "Frequency is the reciprocal of the period: $f = \\dfrac{1}{T} = \\dfrac{1}{0.04} = 25$ Hz.",
  },
  {
    id: "phy-026",
    module: "Physics",
    difficulty: "core",
    prompt:
      "A pulse of sound reflects from a cliff and the echo returns after 2 s. The speed of sound is $340\\,\\text{m s}^{-1}$. How far away is the cliff?",
    options: ["680 m", "170 m", "340 m", "1360 m"],
    correctOption: 2,
    explanation:
      "In 2 s the sound travels $340 \\times 2 = 680$ m, but that is there and back. The cliff is half of that distance away: 340 m.",
  },
  {
    id: "phy-027",
    module: "Physics",
    difficulty: "core",
    prompt: "A cube has sides of 10 cm and a mass of 2.7 kg. What is its density?",
    options: [
      "$27\\,\\text{kg m}^{-3}$",
      "$270\\,\\text{kg m}^{-3}$",
      "$2700\\,\\text{kg m}^{-3}$",
      "$27\\,000\\,\\text{kg m}^{-3}$",
    ],
    correctOption: 2,
    explanation:
      "Convert the side to 0.1 m, so the volume is $0.1^{3} = 10^{-3}\\,\\text{m}^{3}$. Density $= \\dfrac{2.7}{10^{-3}} = 2700\\,\\text{kg m}^{-3}$.",
  },
];
