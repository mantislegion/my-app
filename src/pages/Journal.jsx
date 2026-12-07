import { useState } from 'react';
import useJournal from '../hooks/useJournal.js';
import { capitalizeTerm, pluralizeTerm } from '../hooks/useTerminology.js';
import MarkdownText from '../MarkdownText.jsx';

export default function Journal({ terminology }) {
  const { entries, error, addEntry } = useJournal();
  const memberTerm = capitalizeTerm(terminology.memberTerm);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedBody = body.trim();

    if (!trimmedTitle || !trimmedBody) return;

    addEntry({ title: trimmedTitle, body: trimmedBody });
    setTitle('');
    setBody('');
    setSuccessMessage('Journal entry added.');
    setIsFormOpen(false);
  };

  return (
    <section className="placeholder-page journal-page">
      <header className="placeholder-header">
        <h1>Journal</h1>
        <p className="page-description">{memberTerm} journal</p>
      </header>
      <div className="journal-toolbar">
        <div>
          {successMessage && (
            <p className="export-message" role="status">
              {successMessage}
            </p>
          )}
          {error && (
            <p className="storage-error" role="alert">
              {error}
            </p>
          )}
        </div>
        <button //make full width
          aria-label={
            isFormOpen ? 'Close journal entry form' : 'Open journal entry form'
          }
          aria-controls="journal-entry-form"
          aria-expanded={isFormOpen}
          className="button-primary"
          onClick={() => setIsFormOpen((isOpen) => !isOpen)}
          type="button"
        >
          {isFormOpen ? 'Close form' : 'New entry'}
        </button>
      </div>
      <div className={`journal-layout${isFormOpen ? ' has-entry-form' : ''}`}>
        <form
          hidden={!isFormOpen}
          id="journal-entry-form"
          className="placeholder-card journal-entry-form"
          onSubmit={handleSubmit}
        >
          <h2>New entry</h2>
          <label htmlFor="journal-title">Title</label>
          <input
            id="journal-title"
            onChange={(event) => setTitle(event.target.value)}
            required
            value={title}
          />
          <label htmlFor="journal-body">Entry</label>
          <textarea
            id="journal-body"
            onChange={(event) => setBody(event.target.value)}
            required
            rows={7}
            value={body}
          />
          <small className="markdown-hint">
            Markdown formatting supported.
          </small>
          {body.trim() && (
            <div className="markdown-preview">
              <span className="markdown-preview-label">Entry preview</span>
              <MarkdownText content={body} />
            </div>
          )}
          <button className="button-primary" type="submit">
            Add entry
          </button>
        </form>
        <section
          className="journal-entries"
          aria-labelledby="journal-entries-heading"
        >
          <h2 id="journal-entries-heading">Recent entries</h2>
          {entries.length ? (
            entries.map((entry) => (
              <article className="journal-entry" key={entry.id}>
                <header>
                  <h3>{entry.title}</h3>
                  {entry.createdAt && (
                    <time dateTime={entry.createdAt}>
                      {new Date(entry.createdAt).toLocaleString()}
                    </time>
                  )}
                </header>
                <MarkdownText
                  className="journal-markdown"
                  content={entry.body}
                />
                <p>
                  {entry.linkedMembers?.join(', ') ||
                    `No linked ${pluralizeTerm(memberTerm)}`}
                </p>{' '}
                {/*style this better */}
              </article>
            ))
          ) : (
            <p className="journal-empty-state">No journal entries yet.</p>
          )}
        </section>
      </div>
    </section>
  );
}
