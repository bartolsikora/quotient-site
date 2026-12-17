import type { InterviewPrompt } from "./types";

// Original engineering interview prompts. Each has a framework to say aloud and a plain-text model answer.
export const interviewPrompts: InterviewPrompt[] = [
  {
    id: "int-001",
    topic: "Materials",
    prompt: "A metal spoon left in a hot cup of tea feels hot long before a plastic one does. Why?",
    framework: [
      "Restate the question and say what is being compared (the rate of heat transfer, not the final temperature).",
      "Identify the property that matters: thermal conductivity.",
      "Explain the mechanism: free electrons carry thermal energy quickly through the metal.",
      "Check with a contrast: a wooden spoon is also an insulator, which supports conduction as the cause.",
    ],
    modelAnswer:
      "Both spoons end up at the temperature of the tea, so the difference is about how fast heat travels to your hand. Metals conduct heat much better than plastic, because their free electrons carry thermal energy quickly through the metal. The plastic spoon is a poor conductor, so heat reaches your fingers slowly. A wooden spoon behaves like the plastic one, which points to conduction as the cause.",
  },
  {
    id: "int-002",
    topic: "Structures",
    prompt: "Why do long bridges and railway tracks have expansion joints?",
    framework: [
      "Name the effect: most materials expand when heated.",
      "Estimate the scale: a small expansion per metre adds up over a long span.",
      "Propose the design response: leave gaps or sliding supports so the structure can move.",
      "Consider the trade-off: joints need inspection and wear, especially under heavy traffic.",
    ],
    modelAnswer:
      "Most materials expand when their temperature rises. Over a long span, even a small expansion per metre adds up to a large change in length. If the structure cannot move, stress builds up and it can buckle or crack. Expansion joints, and sliding supports on railway tracks, let the structure grow and shrink. The cost is maintenance, because the joints need regular inspection and can wear.",
  },
  {
    id: "int-003",
    topic: "Estimation",
    prompt: "Roughly how many tennis balls would fit inside a classroom?",
    framework: [
      "State your assumptions about the room size and the ball size.",
      "Estimate the room volume and the volume of one ball.",
      "Adjust for packing: spheres fill only about 60% of a space.",
      "Sanity-check the final number against something you can picture.",
    ],
    modelAnswer:
      "Assume the classroom is about 8 m by 8 m by 3 m, a volume of roughly 200 m³. A tennis ball is about 6.5 cm across, so it sits in a cube of about 0.07 m on each side, roughly 3.4 × 10⁻⁴ m³. Because spheres pack to about 60% of the space, each ball takes about 5.7 × 10⁻⁴ m³. Dividing gives roughly 350,000 balls. As a check, that is about 1,750 balls per cubic metre, which is plausible for a loose pile.",
  },
  {
    id: "int-004",
    topic: "Mechanics",
    prompt: "Why does a bicycle stay upright when it is moving but tip over when it stops?",
    framework: [
      "Name the two stabilising effects: spinning wheels and steering.",
      "Explain how each one corrects a lean.",
      "Note the limits: both weaken at low speed and vanish when stopped.",
      "Connect it to design: the trail of the front fork helps steering self-centre.",
    ],
    modelAnswer:
      "The spinning wheels act like gyroscopes, and their angular momentum resists tilting. Steering also corrects a lean: when the bike leans, turning the front wheel moves the contact point back under the centre of mass. Both effects weaken at low speed and disappear when the bike stops, so it falls over. The exact balance of these effects is still discussed, but both contribute.",
  },
  {
    id: "int-005",
    topic: "Electricity",
    prompt: "Why are high-voltage cables used for long-distance power transmission?",
    framework: [
      "Write the power relationship: for a given power, higher voltage means lower current.",
      "Write the loss relationship: power lost in a cable is I squared R.",
      "Explain the trade-off: higher voltage needs better insulation and clearance.",
      "Name the practical solution: transformers step the voltage up for transmission and down for homes.",
    ],
    modelAnswer:
      "For a fixed power, P = VI, so a higher voltage needs a smaller current. Power lost in the cable is I²R, so halving the current cuts the loss to a quarter. Transformers step the voltage up for long-distance transmission and back down for homes. The trade-off is that higher voltages need more insulation, larger clearances and stricter safety measures.",
  },
];
