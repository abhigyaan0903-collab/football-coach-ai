import Link from "next/link";

export const metadata = { title: "Player Safety | Football Coach AI", description: "Age-aware use, privacy and safe football training guidance." };

export default function SafetyPage() {
  return <main className="legalPage"><Link className="legalBack" href="/">← Back to Football Coach AI</Link><p className="legalEyebrow">PLAYER WELLBEING</p><h1>Player safety</h1><p className="legalUpdated">A safer way to learn and train</p>
    <div className="legalNotice"><b>Age and consent:</b> India’s DPDP framework treats people under 18 as children. A real, verifiable parent/guardian consent and age-assurance process is required where the applicable provisions demand it. A simple age checkbox is not enough.</div>
    <h2>Age-appropriate access</h2><p>Before opening registration to younger players, Football Coach AI must have a verified age/parent-consent workflow, clear child-friendly notices, safe defaults and a way for a parent or guardian to contact the operator and exercise applicable rights. Do not enter a false date of birth or use another person’s account.</p>
    <h2>Safe football practice</h2><ul><li>Warm up and cool down appropriately.</li><li>Use a safe playing area and suitable equipment.</li><li>Build skills progressively; prioritise control and technique over intensity.</li><li>Take breaks, drink water and stop if you feel pain or unwell.</li><li>Follow the instructions of your coach and venue supervisor.</li></ul>
    <h2>Video privacy</h2><ul><li>Ask permission before recording or uploading teammates or other identifiable people.</li><li>Keep school names, addresses, phone numbers and other private details out of clips.</li><li>Use a private account and do not share another player’s report without permission.</li><li>Report suspected misuse or a privacy concern to <b>[insert monitored safety/privacy email]</b>.</li></ul>
    <h2>AI is an assistant, not a referee</h2><p>AI may miss important details or make mistakes. It cannot reliably measure every movement or replace a qualified coach’s judgement. Do not use an AI score to label, shame or make high-stakes decisions about a player.</p>
    <p className="legalEnd">For privacy information, read our <Link href="/privacy">Privacy Policy</Link>. For service rules, read our <Link href="/terms">Terms of Use</Link>.</p>
  </main>;
}
