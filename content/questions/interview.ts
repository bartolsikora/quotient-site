import type { InterviewCategory, InterviewQuestion } from "./types";

// Public interview questions. Each has a solution video that Bartol records himself, so no written
// answers are kept here. Maths uses $...$ (inline) and $$...$$ (display).

export const interviewCategories: InterviewCategory[] = [
  "Maths",
  "Motion",
  "Electricity",
  "Statics",
  "Energy",
];

export const interviewQuestions: InterviewQuestion[] = [
  {
    id: "maths-11",
    category: "Maths",
    prompt:
      "Two dice are rolled, giving outcomes $d_1$ and $d_2$. A score is defined as $S = Ad_1 + Bd_2 + C$, where $A$, $B$ and $C$ are constants. Find $A$, $B$ and $C$ so that the possible values of $S$ cover the integers from 0 to 35 inclusive, with each outcome equally likely.",
  },
  {
    id: "maths-07",
    category: "Maths",
    prompt:
      "Hill's equation is $(F + \\alpha)(v + \\beta) = (F_0 + \\alpha)\\beta$, where $F$ is force, $v$ is muscle shortening velocity, and the rest are constants. Find a function for $P(v)$. Then, given $F_0 = 1$ and $\\alpha = \\beta = \\tfrac{1}{4}$, sketch the power curve and comment on the range of $v$, for positive shortening velocity, where the graph is useful.",
  },
  {
    id: "motion-01",
    category: "Motion",
    prompt:
      "A point mass sits on top of a circle of radius $r$. At what angle from the vertical does the mass leave the surface?",
  },
  {
    id: "electricity-01",
    category: "Electricity",
    prompt:
      "A resistor $R$ is in series with a battery of EMF $V$ and internal resistance $r$. What is the maximum power that can be extracted from the resistor, and at what value of $R$ is it maximised?",
  },
  {
    id: "statics-03",
    category: "Statics",
    prompt:
      "A spherical pressure vessel has radius $r$ and wall thickness $t$, and is under internal pressure $p$. What is the stress in the wall as a function of $p$, $r$ and $t$?",
  },
  {
    id: "energy-01",
    category: "Energy",
    prompt:
      "On a frozen lake, the ice is $-10\\,^\\circ\\text{C}$ at the upper surface and $0\\,^\\circ\\text{C}$ at the lower surface, which is in contact with water. The ice layer is 10 mm thick. The thermal conductivity of ice is 2.013 W m$^{-1}$ K$^{-1}$, its density is 920 kg m$^{-3}$, and the latent heat of fusion of water is 335 kJ kg$^{-1}$. Calculate the rate of heat conduction through the ice. Estimate the instantaneous rate of increase of ice thickness, $dx/dt$, ignoring the heat capacity of the ice. Explain why water freezes first at the surface, and what the benefits of this are.",
  },
];
