import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './app.css';
import './navbar.css';
import './members.css';
import './placeholder.css';
import Page from './pages/Page.jsx';

const MEMBERS_STORAGE_KEY = 'members';

function loadSavedMembers() {
  try {
    const savedMembers = localStorage.getItem(MEMBERS_STORAGE_KEY);
    if (savedMembers === null) {
      return { members: [], error: '', dirty: false };
    }

    const parsedMembers = JSON.parse(savedMembers);
    if (!Array.isArray(parsedMembers)) {
      throw new Error('Saved member data is not a list.');
    }

    const members = parsedMembers.map((member) => {
      if (!member || typeof member !== 'object' || member.id == null) {
        throw new Error('Saved member data contains an invalid entry.');
      }

      return {
        id: member.id,
        name: typeof member.name === 'string' ? member.name : '',
        details: typeof member.details === 'string' ? member.details : '',
        roles: typeof member.roles === 'string' ? member.roles : '',
      };
    });

    return { members, error: '', dirty: false };
  } catch (error) {
    return {
      members: [],
      error: `Saved members could not be loaded: ${error.message}`,
      dirty: false,
    };
  }
}

function App() {
  const [page, setPage] = useState('members');
  const [memberState, setMemberState] = useState(loadSavedMembers);
  const { members } = memberState;

  useEffect(() => {
    if (!memberState.dirty) return;

    try {
      localStorage.setItem(MEMBERS_STORAGE_KEY, JSON.stringify(members));
      setMemberState((currentState) =>
        currentState.error ? { ...currentState, error: '' } : currentState,
      );
    } catch (error) {
      setMemberState((currentState) => ({
        ...currentState,
        error: `Members could not be saved: ${error.message}`,
      }));
    }
  }, [memberState.dirty, members]);

  const saveMember = (member, existingId) => {
    setMemberState((currentState) => ({
      ...currentState,
      members:
        existingId == null
          ? [...currentState.members, { ...member, id: crypto.randomUUID() }]
          : currentState.members.map((currentMember) =>
              currentMember.id === existingId
                ? { ...currentMember, ...member }
                : currentMember,
            ),
      dirty: true,
    }));
  };

  const deleteMember = (id) => {
    setMemberState((currentState) => ({
      ...currentState,
      members: currentState.members.filter((member) => member.id !== id),
      dirty: true,
    }));
  };

  return (
    <div className="app-shell">
      <Navbar currentPage={page} onNavigate={setPage} />
      <main className="app-content">
        {memberState.error && (
          <p className="storage-error" role="alert">
            {memberState.error}
          </p>
        )}
        <Page
          currentPage={page}
          members={members}
          onSaveMember={saveMember}
          onDeleteMember={deleteMember}
        />
      </main>
    </div>
  );
}

function Navbar({ currentPage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">
          H
        </span>
        <div className="brand-copy">
          <strong>Headmates</strong>
          <small>A space for your system</small>
        </div>
      </div>
      <nav className="nav-links" aria-label="Main navigation">
        {[
          ['profile', 'System'],
          ['members', 'Headmates'],
          ['activity', 'Activity'],
          ['settings', 'Settings'],
          ['journal', 'Journal'],
        ].map(([page, label]) => (
          <button
            className="nav-item"
            type="button"
            key={page}
            aria-current={currentPage === page ? 'page' : undefined}
            onClick={() => onNavigate(page)}
          >
            {label}
          </button>
        ))}
      </nav>
    </aside>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
