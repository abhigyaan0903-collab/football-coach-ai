import Link from "next/link";

export const metadata = { title: "Contact | Football Coach AI", description: "Contact Football Coach AI for support, privacy and safety requests." };

export default function ContactPage() {
  return <main className="legalPage"><Link className="legalBack" href="/">← Back to Football Coach AI</Link><p className="legalEyebrow">SUPPORT</p><h1>Contact Football Coach AI</h1><p className="legalUpdated">We want users to be able to reach a real service operator.</p>
    <div className="legalNotice"><b>Action required before public launch:</b> Add a monitored email address and the operator’s legal name/address. Do not publish this page with placeholders.</div>
    <h2>General support</h2><p><b>Email:</b> [insert monitored support email]</p>
    <h2>Privacy and data requests</h2><p><b>Email:</b> [insert monitored privacy email]</p>
    <h2>Player safety and complaints</h2><p><b>Email:</b> [insert monitored safety/grievance email]</p>
    <h2>Operator details</h2><p><b>Legal name:</b> [insert legal name/entity]<br/><b>Business address:</b> [insert full address, country]</p>
    <p className="legalEnd">See the <Link href="/privacy">Privacy Policy</Link> and <Link href="/terms">Terms of Use</Link>.</p>
  </main>;
}
