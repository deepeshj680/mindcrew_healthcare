// rules.js
export const RULES = [
  {
    id: "r-fever",
    name: "Fever pattern",
    keywords: ["fever", "high temperature", "temperature", "hot"],
    suggestion:
      "You might have a fever. Drink water, rest, and check your temperature. You can take paracetamol (Tylenol) to lower fever. If your temperature is above 102°F (39°C) or you feel very sick, see a doctor.",
    confidence: 0.8,
    rationale: "Match on fever-related keywords",
  },
  {
    id: "r-cough-cold",
    name: "Cough & Cold",
    keywords: ["cough", "sore throat", "runny nose", "congestion"],
    suggestion:
      "You may have a cold. Drink warm fluids, rest, and try gargling salt water for sore throat. You can use cough syrup (like Benadryl) or paracetamol for pain. If you have trouble breathing, see a doctor.",
    confidence: 0.7,
    rationale: "Multiple respiratory symptom keywords matched",
  },
  {
    id: "r-chest-pain",
    name: "Chest pain (alert)",
    keywords: [
      "chest pain",
      "pressure in chest",
      "tightness",
      "shortness of breath",
    ],
    suggestion:
      "Chest pain can be serious. If it is sudden, very strong, or you also have trouble breathing, call emergency services (ambulance) right away. Do not take medicine without talking to a doctor.",
    confidence: 0.95,
    rationale: "High-alert keywords indicating possible emergency",
  },
  {
    id: "r-headache-migraine",
    name: "Headache / Migraine",
    keywords: ["headache", "migraine", "throbbing", "sensitivity to light"],
    suggestion:
      "You have a headache. Rest in a quiet, dark room. You can take paracetamol or ibuprofen for pain. If your headache is very strong or keeps coming back, see a doctor.",
    confidence: 0.6,
    rationale: "Headache-related keywords matched",
  },
  {
    id: "r-stomach-upset",
    name: "Stomach upset",
    keywords: [
      "stomach ache",
      "nausea",
      "vomiting",
      "diarrhea",
      "abdominal pain",
    ],
    suggestion:
      "You have an upset stomach. Drink water, eat simple foods like rice or toast. You can take ORS (oral rehydration salts) for diarrhea. If you keep vomiting or have diarrhea for more than 2 days, see a doctor.",
    confidence: 0.65,
    rationale: "Gastrointestinal keywords matched",
  },
];
