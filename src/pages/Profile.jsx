import { capitalizeTerm } from '../hooks/useTerminology.js';

export default function Profile({ terminology }) {
  const systemTerm = capitalizeTerm(terminology.systemTerm);
  return (
    <section className="placeholder-page">
      <header className="placeholder-header">
        <h1>Profile</h1>
        <p className="page-description">
          Names, pronouns, and other {terminology.systemTerm.toLowerCase()}{' '}
          details.
        </p>
      </header>
      <div className="placeholder-card">
        <h2>{systemTerm} details</h2>
        <p>{systemTerm} details aren't editable yet.</p>
      </div>
      {/*
       add forms for system details
        -   name/moniker
        -  description
        -  pronouns
        -  avatar photo
        -  tag
        -  color
      */}
    </section>

  );
}
