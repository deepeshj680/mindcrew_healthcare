// rules.js
export const RULES = [
  {
    id: "r-fever",
    name: "Fever pattern",
    keywords: ["fever", "high temperature", "temperature", "hot"],
    suggestion:
      "You might have a fever. Drink water, rest, and check your temperature. You can take paracetamol (Tylenol) to lower fever. If your temperature is above 102°F (39°C) or you feel very sick, see a doctor.",
    confidence: 0.8,
    rationale:
      "Fever is usually a sign that your body is fighting an infection, such as a cold, flu, or other illness. It helps your immune system work better, but high or persistent fever can be dangerous and needs medical attention.",
  },
  {
    id: "r-cough-cold",
    name: "Cough & Cold",
    keywords: ["cough", "sore throat", "runny nose", "congestion"],
    suggestion:
      "You may have a cold. Drink warm fluids, rest, and try gargling salt water for sore throat. You can use cough syrup (like Benadryl) or paracetamol for pain. If you have trouble breathing, see a doctor.",
    confidence: 0.7,
    rationale:
      "Cough and cold are usually caused by viral infections that affect your nose and throat. They can also be triggered by allergies or irritants. Most colds get better in a few days, but severe symptoms may need a doctor's care.",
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
      "Chest pain can be serious. If it is sudden, very strong, or you also have trouble breathing, call emergency services (ambulance) right away. Do not take medicine without talking to a doctor. You should rest, avoid physical activity, and monitor your symptoms. If pain spreads to your arm, neck, or jaw, or you feel dizzy or sweaty, seek help immediately.",
    confidence: 0.95,
    rationale:
      "Chest pain can happen due to many reasons, such as heart problems (like angina or heart attack), muscle strain, or even anxiety. It is important to get checked because some causes are life-threatening. Sudden, severe, or persistent chest pain needs urgent medical attention.",
  },
  {
    id: "r-headache-migraine",
    name: "Headache / Migraine",
    keywords: ["headache", "migraine", "throbbing", "sensitivity to light"],
    suggestion:
      "You have a headache. Rest in a quiet, dark room. You can take paracetamol or ibuprofen for pain. If your headache is very strong or keeps coming back, see a doctor.",
    confidence: 0.6,
    rationale:
      "Headaches can be caused by stress, dehydration, lack of sleep, or underlying medical conditions. Migraines are a type of headache with specific triggers and symptoms. Persistent or severe headaches should be checked by a doctor.",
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
    rationale:
      "Stomach upset can be caused by infections, food poisoning, stress, or eating something that doesn't agree with you. Most cases are mild, but persistent vomiting or diarrhea can lead to dehydration and needs medical attention.",
  },
];
