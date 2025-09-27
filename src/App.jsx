import React, { useState } from "react";
import { createSymptom } from "./api";
import AuthPage from "./components/AuthPage";
import SymptomHistory from "./components/SymptomHistory";
import SymptomForm from "./components/SymptomForm";
import SuggestionsList from "./components/SuggestionsList";
import AISuggestion from "./components/AISuggestion";
import { RULES } from "./utils/rules";
import {
  normalizeText,
  findMatchingRules,
  callLLMForSuggestion,
} from "./utils/helpers";

// Symptom Suggester Prototype
// - Single-file React component (Tailwind classes assumed available)
// - Mock login, symptom input, simple rules-based reasoning engine
// - Optional AI integration example (pseudo-fetch) to augment suggestions
// - Default export is a React component that can be dropped into a React app

// How to run:
// 1. Create a React app (e.g. using Vite or Create React App).
// 2. Ensure Tailwind CSS is configured (or replace classes with your own CSS).
// 3. Drop this file into your project and render <SymptomSuggesterApp />.
// 4. To connect a real LLM, replace the fetch in `callLLMForSuggestion` with your API call.

// WARNING / DISCLAIMER (visible to users):
// This prototype is for demonstration only. It is NOT medical advice. Always consult a qualified
// healthcare professional for diagnosis and treatment.

// --------------------------
// React component
// --------------------------
export default function SymptomSuggesterApp() {
  const [user, setUser] = useState(null);
  const [symptomsText, setSymptomsText] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [aiSuggestion, setAiSuggestion] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showReasoning, setShowReasoning] = useState(true);

  // handleLogin removed, handled by AuthPage

  async function handleSuggest(e) {
    e && e.preventDefault && e.preventDefault();
    setAiSuggestion(null);
    setSuggestions([]);

    // Save symptom to backend
    if (user && symptomsText.trim()) {
      try {
        await createSymptom({ userId: user._id, description: symptomsText });
      } catch (err) {
        console.error("Error saving symptom:", err);
      }
    }

    const fired = findMatchingRules(symptomsText, RULES);
    const mapped = fired.map((f) => ({
      id: f.ruleId,
      title: f.ruleName,
      suggestion: f.rule.suggestion,
      score: Math.round(f.score * 100) / 100,
      confidence: f.rule.confidence,
      rationale: f.rule.rationale,
    }));
    setSuggestions(mapped);
    setLoading(true);
    try {
      const ai = await callLLMForSuggestion(symptomsText, fired);
      setAiSuggestion(ai);
    } catch (err) {
      console.error(err);
      setAiSuggestion({
        suggestion: "AI suggestion failed. Please try again.",
        confidence: 0,
      });
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    setUser(null);
    setNameInput("");
    setSymptomsText("");
    setSuggestions([]);
    setAiSuggestion(null);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-white flex flex-col">
      {/* Hero Section: Banner, Mission, Vision, Motto, Stats */}
      <div className="w-full bg-blue-700 py-10 px-4 flex flex-col items-center justify-center shadow-lg">
        <img
          src="https://www.bombayhospitalindore.com/resources/assets/images/indore.png"
          alt="Hospital Logo"
          className="w-24 h-24 rounded-full shadow-lg mb-4"
        />
        <h1 className="text-4xl font-bold text-white mb-2 text-center drop-shadow">
          Healthcare Symptom Suggester
        </h1>
        <p className="text-lg text-blue-100 text-center mb-2">
          Preeminent NABH Accredited Hospital in Madhya Pradesh
        </p>
        <div className="flex flex-wrap gap-8 justify-center mt-6">
          <div className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center w-40">
            <span className="text-2xl font-bold text-blue-700">75+</span>
            <span className="text-sm text-gray-600">Years of Medical Care</span>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center w-40">
            <span className="text-2xl font-bold text-blue-700">70+</span>
            <span className="text-sm text-gray-600">Qualified Doctors</span>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center w-40">
            <span className="text-2xl font-bold text-blue-700">67</span>
            <span className="text-sm text-gray-600">Bedded Intensive Care</span>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center w-40">
            <span className="text-2xl font-bold text-blue-700">24500+</span>
            <span className="text-sm text-gray-600">Happy Patients</span>
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-8 mt-8 w-full max-w-4xl justify-center">
          <div className="bg-blue-50 rounded-xl shadow p-6 flex-1">
            <h2 className="text-xl font-bold text-blue-700 mb-2">Mission</h2>
            <p className="text-gray-700 text-sm">
              Bombay Hospital shall provide the best possible medical treatment,
              delivered most efficiently, in the shortest possible time, at
              minimum cost, to all sections of the society, irrespective of
              caste, creed or religion.
            </p>
          </div>
          <div className="bg-blue-50 rounded-xl shadow p-6 flex-1">
            <h2 className="text-xl font-bold text-blue-700 mb-2">Vision</h2>
            <p className="text-gray-700 text-sm">
              To render the same level of service to the poor that the rich will
              get in a good hospital.
            </p>
          </div>
          <div className="bg-blue-50 rounded-xl shadow p-6 flex-1">
            <h2 className="text-xl font-bold text-blue-700 mb-2">Motto</h2>
            <p className="text-gray-700 text-sm">
              A Patient is the most important person in our hospital. He is not
              an interruption to our work. He is the purpose of it.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content: Auth, Dashboard, Features */}
      <div className="flex-1 flex items-start justify-center py-8 px-2">
        <div className="max-w-5xl w-full">
          {!user ? (
            <AuthPage onAuthSuccess={setUser} />
          ) : (
            <div className="space-y-8">
              {/* Department Cards */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-blue-700 mb-4 text-center">
                  Departments & Specialties
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                  {[
                    {
                      name: "Cardiology",
                      icon: "https://cdn-icons-png.flaticon.com/128/1684/1684382.png",
                    },
                    {
                      name: "Chest Medicine",
                      icon: "https://cdn-icons-png.flaticon.com/128/1684/1684380.png",
                    },
                    {
                      name: "Gastroentrology",
                      icon: "https://cdn-icons-png.flaticon.com/128/1684/1684383.png",
                    },
                    {
                      name: "General Medicine",
                      icon: "https://cdn-icons-png.flaticon.com/128/1684/1684375.png",
                    },
                    {
                      name: "Neonatology",
                      icon: "https://cdn-icons-png.flaticon.com/128/1684/1684381.png",
                    },
                    {
                      name: "Nephrology",
                      icon: "https://cdn-icons-png.flaticon.com/128/1684/1684384.png",
                    },
                    {
                      name: "Neurology",
                      icon: "https://cdn-icons-png.flaticon.com/128/1684/1684385.png",
                    },
                    {
                      name: "Oncology",
                      icon: "https://cdn-icons-png.flaticon.com/128/1684/1684386.png",
                    },
                    {
                      name: "Paediatrics",
                      icon: "https://cdn-icons-png.flaticon.com/128/1684/1684387.png",
                    },
                  ].map((dept) => (
                    <div
                      key={dept.name}
                      className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center"
                    >
                      <img
                        src={dept.icon}
                        alt={dept.name}
                        className="w-12 h-12 mb-2"
                      />
                      <div className="font-bold text-blue-700 mb-1 text-center">
                        {dept.name}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Facilities & Services */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-blue-700 mb-4 text-center">
                  Facilities & Services
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                  {[
                    {
                      name: "Top Level Doctors",
                      icon: "https://cdn-icons-png.flaticon.com/128/1077/1077012.png",
                    },
                    {
                      name: "Modern Equipment",
                      icon: "https://cdn-icons-png.flaticon.com/128/2966/2966483.png",
                    },
                    {
                      name: "Patient Care",
                      icon: "https://cdn-icons-png.flaticon.com/128/1684/1684375.png",
                    },
                    {
                      name: "Quality Health Care",
                      icon: "https://cdn-icons-png.flaticon.com/128/1684/1684382.png",
                    },
                    {
                      name: "Medical Counseling",
                      icon: "https://cdn-icons-png.flaticon.com/128/1684/1684381.png",
                    },
                    {
                      name: "Emergency Help",
                      icon: "https://cdn-icons-png.flaticon.com/128/1684/1684380.png",
                    },
                  ].map((fac) => (
                    <div
                      key={fac.name}
                      className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center"
                    >
                      <img
                        src={fac.icon}
                        alt={fac.name}
                        className="w-12 h-12 mb-2"
                      />
                      <div className="font-bold text-blue-700 mb-1 text-center">
                        {fac.name}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Why Choose Us */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-blue-700 mb-4 text-center">
                  Why Choose Us?
                </h2>
                <ul className="list-disc list-inside text-gray-700 text-center">
                  <li>
                    All super-specialists doctors available under one roof
                  </li>
                  <li>Most Senior and Experienced Doctors</li>
                  <li>Specialized Doctors for specific Problem</li>
                  <li>24/7 ICU Backup for critical Patients</li>
                  <li>
                    Ultra-modern class 100 modular laminar operation Theaters
                  </li>
                  <li>
                    All support Specialities labs, Radiology, including CT SCAN,
                    Pharmacy, etc available
                  </li>
                </ul>
              </div>

              {/* Main App Features: User Info, Symptom History, Forms, Suggestions */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-sm text-gray-500">Signed in as</div>
                  <div className="font-medium">{user.name}</div>
                </div>
                <div>
                  <button
                    onClick={handleLogout}
                    className="px-3 py-1 border rounded-lg text-sm transition-colors duration-200 hover:bg-red-100 hover:text-red-600"
                  >
                    Logout
                  </button>
                </div>
              </div>
              <SymptomHistory user={user} />
              <SymptomForm
                symptomsText={symptomsText}
                setSymptomsText={setSymptomsText}
                handleSuggest={handleSuggest}
                showReasoning={showReasoning}
                setShowReasoning={setShowReasoning}
                loading={loading}
              />
              <SuggestionsList
                suggestions={suggestions}
                showReasoning={showReasoning}
              />
              <AISuggestion
                aiSuggestion={aiSuggestion}
                loading={loading}
                showReasoning={showReasoning}
              />
              <div className="text-xs text-gray-400 text-center">
                Tip: This prototype shows how to combine simple rules with an
                LLM to produce friendly outputs. Always include a clear safety
                notice.
              </div>
              {/* Contact Info */}
              <div className="mt-8 text-center text-sm text-gray-600">
                <div className="font-bold text-blue-700">Contact Us</div>
                <div>
                  123 Main Street, Sector 42, Cityville, Countryland 123456
                </div>
                <div>
                  Email:{" "}
                  <a
                    href="mailto:info@randomhealth.com"
                    className="text-blue-700 underline"
                  >
                    info@randomhealth.com
                  </a>
                </div>
                <div>
                  Phone:{" "}
                  <a href="tel:+1234567890" className="text-blue-700 underline">
                    +1 234 567 890
                  </a>
                </div>
                <div>
                  Emergency:{" "}
                  <a href="tel:9876543210" className="text-blue-700 underline">
                    9876543210
                  </a>
                </div>
                <div>OPD: 8:00 AM - 4:00 PM, Sunday - Friday</div>
              </div>
            </div>
          )}
          <footer className="mt-6 text-xs text-gray-500 text-center">
            Built as a prototype. Not for production use.
          </footer>
        </div>
      </div>
    </div>
  );
}
