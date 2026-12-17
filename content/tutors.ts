// Tutors shown on /tutoring. Edit this file to add vetted external tutors.
// Only list a tutor once they have been vetted. Availability is confirmed by email after an inquiry.

export type Tutor = {
  name: string;
  role: string;
  background: string;
  areas: string[];
};

export const founder: Tutor = {
  name: "Bartol",
  role: "Founder",
  // Wording to be confirmed by Bartol before launch. See DECISIONS.md, item 4.
  background:
    "Bachelor's and Master's in Engineering Science (Mechanical Engineering), St John's College, University of Oxford. Six years of admissions exam tutoring, the last two full-time.",
  areas: ["ESAT", "Interview preparation", "Engineering application strategy"],
};

export const vettedTutors: Tutor[] = [];
