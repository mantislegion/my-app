import { capitalizeTerm } from '../hooks/useTerminology.js';

export default function Activity({ terminology }) {
  const memberTerm = capitalizeTerm(terminology.memberTerm);
  return (
    <section className="placeholder-page">
      <header className="placeholder-header">
        <h1>Activity</h1>
        <p className="page-description">{memberTerm} activity</p>
      </header>
      <div className="placeholder-card">
        <h2>Recent activity</h2>
        <p>No activity yet.</p>
      </div>
    </section>
  );
}
