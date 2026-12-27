import type { Category } from "@/data/categories";

export type CoachingPack = {
  intro: string;
  checklist: string[];
  questions: string[];
  watchouts: string[];
  humanRoute: string;
};

export function coachingFor(category: Category): CoachingPack {
  const [a, b, c] = category.subtopics;
  const urgent = category.safetyTag === "Scam / Urgent" || category.safetyTag === "High-Stakes / Urgent";
  const legal = category.safetyTag === "High-Stakes / Legal";

  return {
    intro: `Use this page to prepare for ${category.name.toLowerCase()}. Cover ${a.toLowerCase()}, ${b.toLowerCase()}, and ${c.toLowerCase()} before you sign, pay, or decide.`,
    checklist: [
      `Write down what happened, or what you were asked to do, in your own words.`,
      `Open the ${a} notes and list the names, dates, and papers you already have.`,
      `Check ${b}: what is being offered, what it costs, and what happens if you wait.`,
      `Look at ${c} and mark anything that feels rushed, secret, or hard to undo.`,
      `Pause before you pay, sign, or share account details.`,
      `Tell a trusted person what you are considering, if you want a second set of eyes.`,
      `Keep copies of letters, texts, estimates, and photos on this device or in a folder you control.`,
    ],
    questions: [
      `What exactly am I agreeing to if I say yes today?`,
      `Can I have this in writing, including fees, deadlines, and how to cancel?`,
      `Who is the licensed person or official office I can verify independently?`,
      `What happens if I wait 24 hours and check with someone I trust?`,
      `Which papers should I keep, and which numbers should I never share?`,
    ],
    watchouts: [
      urgent
        ? "Pressure to act now, keep it secret, or pay with gift cards, wire, crypto, or cash is a stop sign."
        : "A rushed deadline with no written terms is a reason to pause.",
      "A caller or visitor who will not let you hang up or check with a known number is not a safe next step.",
      legal
        ? "Rules vary by state. A named legal-aid office or licensed professional is the human route, not this app."
        : "If a fact is not in your papers, say so and ask for the source.",
      "Never share passwords, one-time codes, or full account numbers to “verify” yourself.",
    ],
    humanRoute: urgent
      ? "If money, secrecy, or account details are being demanded right now, stop and open Scam help. If anyone is in danger, call 911."
      : legal
        ? "For a binding decision, contact legal aid, the state bar referral service, or another licensed professional you choose."
        : "If you are unsure, pause and check with a trusted person or the official office named on your papers.",
  };
}
