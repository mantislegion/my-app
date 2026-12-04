export default function Journal() {
  const handleCreateEntry = () => {
    window.alert('Journal entry creation is not implemented yet.');
  };

  return (
    <section className="placeholder-page">
      <header className="placeholder-header">
        <h1>Journal</h1>
        <p className="page-description">Member journal</p>
      </header>
      <div className="placeholder-card">
        <h2>Recent journal</h2>
        <p>No journal yet.</p>
        <button
          className="button-primary"
          type="button"
          onClick={handleCreateEntry}
        >
          Create Journal Entry
        </button>
      </div>
    </section>
  );
}
