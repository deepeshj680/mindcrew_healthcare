// helpers.js
export function normalizeText(t = "") {
  return t.toLowerCase();
}

export function findMatchingRules(symptomsText, RULES) {
  const text = normalizeText(symptomsText);
  const fired = [];

  for (const rule of RULES) {
    let matches = 0;
    for (const kw of rule.keywords) {
      if (text.includes(kw)) matches++;
    }
    // simple scoring: fraction of keywords matched
    const score = matches / Math.max(1, rule.keywords.length);

    if (score > 0) {
      fired.push({
        ruleId: rule.id,
        ruleName: rule.name,
        matches,
        score,
        rule,
      });
    }
  }

  // sort by score desc then by rule confidence
  fired.sort(
    (a, b) => b.score - a.score || b.rule.confidence - a.rule.confidence
  );
  return fired;
}

export async function callLLMForSuggestion(symptomsText, firedRules) {
  await new Promise((r) => setTimeout(r, 600));
  let suggestion = "";
  if (firedRules.length === 0) {
    suggestion =
      "I am not sure about your symptoms. Please describe them clearly or talk to a doctor if you feel very sick.";
  } else {
    suggestion = `You may have: ${firedRules
      .map((f) => f.ruleName)
      .join(
        ", "
      )}. Try the advice above, and you can use common medicines like paracetamol for fever or pain, cough syrup for cough, and ORS for diarrhea. If you do not feel better in 2 days or feel very sick, see a doctor.`;
  }
  return {
    suggestion: suggestion + " (Not medical advice.)",
    confidence: 0.75,
    reasoning: firedRules.length
      ? `Matched: ${firedRules.map((f) => f.ruleName).join(", ")}`
      : "No clear rule matched",
  };
}
