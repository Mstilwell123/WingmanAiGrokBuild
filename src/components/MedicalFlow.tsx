"use client";

import { useEffect, useMemo, useState } from "react";
import { MEDICAL_KEY, readJson, writeJson } from "@/lib/storage";

const TABS = [
  {
    id: "doctor",
    label: "Doctor visit",
    steps: [
      "Write the reason for the visit in one or two sentences.",
      "List medicines, allergies, and recent changes. Leave out full ID numbers.",
      "Bring the insurance card, a photo ID, and any referral papers.",
      "Ask what the visit is for, what happens next, and when you will hear results.",
      "Ask for the plan in writing, including warning signs that need a call back.",
    ],
    questions: [
      "What are we checking today, and what would change the plan?",
      "What should I watch for at home, and whom do I call?",
      "Is this visit billed as a regular office visit or something else?",
    ],
    flags: [
      "A form is pushed at you before anyone explains it.",
      "You are told you cannot ask questions or take notes.",
      "Chest pain, trouble breathing, sudden weakness, or confusion: call 911.",
    ],
  },
  {
    id: "insurance",
    label: "Health insurance",
    steps: [
      "Find the member services number on the card. Use that number, not a text link.",
      "Write the date, the person you spoke with, and what they said.",
      "Ask whether a service needs prior authorization before it happens.",
      "If a claim is denied, ask for the denial in writing and the appeal deadline.",
      "Keep explanation-of-benefit letters with your notes.",
    ],
    questions: [
      "Is this clinician and facility in network for my plan?",
      "What will I owe if I go ahead, and can I have an estimate?",
      "How do I appeal, and what is the deadline?",
    ],
    flags: [
      "A caller asks for your full Medicare or bank number to “keep coverage.” Hang up and call the number on your card.",
      "You are told to pay a bill immediately with a gift card or wire.",
      "A denial is accepted with no written reason.",
    ],
  },
  {
    id: "senior",
    label: "Senior care",
    steps: [
      "Name who is deciding: the older adult, with help only if they want it.",
      "List daily needs: medicines, mobility, meals, memory, and night safety.",
      "Ask a care home or agency for fees, staffing, and discharge rules in writing.",
      "Read admission agreements before anyone signs. Ask what is optional.",
      "Keep a family care plan with names and phone numbers, stored by the senior.",
    ],
    questions: [
      "What is included in the monthly fee, and what costs extra?",
      "Who can change the care level, and how much notice is given?",
      "How are complaints handled, and what is the discharge process?",
    ],
    flags: [
      "Someone asks the older adult to sign while they are rushed or confused.",
      "Money is requested in secret, or mail and accounts are taken over.",
      "If you suspect abuse or neglect, contact Adult Protective Services or call 911 if there is danger.",
    ],
  },
] as const;

type Progress = Record<string, boolean>;

export function MedicalFlow() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("doctor");
  const [progress, setProgress] = useState<Progress>({});

  useEffect(() => {
    setProgress(readJson<Progress>(MEDICAL_KEY, {}));
  }, []);

  const current = useMemo(() => TABS.find((item) => item.id === tab) ?? TABS[0], [tab]);

  function toggle(key: string) {
    const next = { ...progress, [key]: !progress[key] };
    setProgress(next);
    writeJson(MEDICAL_KEY, next);
  }

  return (
    <section className="wingman-card active-flow">
      <div role="tablist" aria-label="Medical subtopics" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            className="pill"
            onClick={() => setTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" style={{ marginTop: 16 }}>
        <h2>{current.label} checklist</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {current.steps.map((step, index) => {
            const key = `${current.id}-${index}`;
            return (
              <li key={key} style={{ marginBottom: 8 }}>
                <label style={{ display: "flex", gap: 10, alignItems: "flex-start", minHeight: 44 }}>
                  <input
                    type="checkbox"
                    checked={Boolean(progress[key])}
                    onChange={() => toggle(key)}
                    style={{ width: 22, height: 22, marginTop: 4 }}
                  />
                  <span>{step}</span>
                </label>
              </li>
            );
          })}
        </ul>

        <h3>Questions to ask</h3>
        <ul>
          {current.questions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h3>Red-flag watch-outs</h3>
        <ul>
          {current.flags.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
