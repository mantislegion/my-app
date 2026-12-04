// Import React's rendering mode and hooks for state and side effects.
import { StrictMode, useEffect, useState } from 'react';
// Import the function that attaches the React app to the HTML page.
import { createRoot } from 'react-dom/client';
import './app.css';
import './navbar.css';
import './members.css';
import './placeholder.css';
// Import the component that displays one member.
import Member from './members.jsx';

// Use one consistent key for reading and writing the saved member list.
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

// The top-level component owns the app's current page and member data.
function App() {
  // Start on the members page; setPage changes this when a nav button is clicked.
  const [page, setPage] = useState('members');
  const [memberState, setMemberState] = useState(loadSavedMembers);
  const { members } = memberState;

  // Keep the browser's saved copy in sync whenever the members array changes.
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
      {/* Show navigation and the page selected by the user. */}
      <Navbar currentPage={page} onNavigate={setPage} />
      <main className="app-content">
        {/* Pass member data and its add action to whichever page is selected. */}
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

// Render the member form and one Member component per saved member.
function Members({ members, onSaveMember, onDeleteMember }) {
  const [form, setForm] = useState({ name: '', details: '', roles: '' });
  const [editingId, setEditingId] = useState(null);

  const resetForm = () => {
    setForm({ name: '', details: '', roles: '' });
    setEditingId(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = form.name.trim();
    if (!name) return;

    onSaveMember(
      {
        name,
        details: form.details.trim(),
        roles: form.roles.trim(),
      },
      editingId,
    );
    resetForm();
  };

  const startEditing = (member) => {
    setForm({
      name: member.name,
      details: member.details,
      roles: member.roles,
    });
    setEditingId(member.id);
  };

  return (
    // Associate this section with its heading for assistive technology.
    <section className="members-page" aria-labelledby="members-heading">
      <header className="members-header">
        <div>
          <h1 id="members-heading">Headmates</h1>
          <p className="page-description">
            Names, notes, and roles for your headmates.
          </p>
        </div>
        <span className="member-count">
          {members.length} {members.length === 1 ? 'headmate' : 'headmates'}
        </span>
      </header>
      <div className="members-workspace">
        <form className="member-form" onSubmit={handleSubmit}>
          <div className="form-heading">
            <h2 className="member-form-title">
              {editingId == null ? 'Add a headmate' : 'Edit headmate'}
            </h2>
            <p>Add notes. Roles are optional.</p>
          </div>
          <label>
            Name
            <input
              autoComplete="name"
              onChange={(event) =>
                setForm({ ...form, name: event.target.value })
              }
              placeholder="Name"
              required
              value={form.name}
            />
          </label>
          <label>
            Notes
            <textarea
              onChange={(event) =>
                setForm({ ...form, details: event.target.value })
              }
              placeholder="Notes about this headmate"
              rows={3}
              value={form.details}
            />
          </label>
          <label>
            System roles
            <input
              onChange={(event) =>
                setForm({ ...form, roles: event.target.value })
              }
              placeholder="e.g. host, protector"
              value={form.roles}
            />
          </label>
          <div className="member-actions">
            <button className="button-primary" type="submit">
              {editingId == null ? 'Add headmate' : 'Save changes'}
            </button>
            {editingId != null && (
              <button
                className="button-secondary"
                type="button"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
        <section className="directory" aria-labelledby="directory-heading">
          <div className="directory-heading">
            <div>
              <h2 id="directory-heading">In this system</h2>
              <p>Headmates you've added</p>
            </div>
          </div>
          <div className="members-list" id="members-list">
            {/* Convert each member object into a component; its id helps React track it. */}
            {members.length ? (
              members.map((member) => (
                <Member
                  key={member.id}
                  name={member.name}
                  details={member.details}
                  roles={member.roles}
                  onEdit={() => startEditing(member)}
                  onDelete={() => {
                    if (editingId === member.id) resetForm();
                    onDeleteMember(member.id);
                  }}
                />
              ))
            ) : (
              <p className="empty-state">
                No headmates yet. Add someone with the form.
              </p>
            )}
          </div>
        </section>
      </div>
    </section>
  );
}

// Placeholder page shown when the user selects Profile.
function Profile() {
  return (
    <section className="placeholder-page">
      <header className="placeholder-header">
        <h1>Profile</h1>
        <p className="page-description">
          Names, pronouns, and other system details.
        </p>
      </header>
      <div className="placeholder-card">
        <h2>System details</h2>
        <p>System details aren't editable yet.</p>
      </div>
    </section>
  );
}
function Activity() {
  return (
    <section className="placeholder-page">
      <header className="placeholder-header">
        <h1>Activity</h1>
        <p className="page-description">member activity</p>
      </header>
      <div className="placeholder-card">
        <h2>Recent activity</h2>
        <p>No activity yet.</p>
      </div>
    </section>
  );
}

// Placeholder page shown when the user selects Settings.
function Settings() {
  const [exportMessage, setExportMessage] = useState('');
  const [exportError, setExportError] = useState('');

  const exportStorage = () => {
    setExportMessage('');
    setExportError('');

    try {
      const storageEntries = [];
      for (let index = 0; index < localStorage.length; index += 1) {
        const key = localStorage.key(index);
        if (key === null) continue;

        const value = localStorage.getItem(key);
        try {
          storageEntries.push([key, JSON.parse(value)]);
        } catch {
          storageEntries.push([key, value]);
        }
      }

      const storageData = Object.fromEntries(storageEntries);
      const blob = new Blob([JSON.stringify(storageData, null, 2)], {
        type: 'application/json',
      });
      const downloadUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const date = new Date().toISOString().slice(0, 10);

      link.href = downloadUrl;
      link.download = `headmates-storage-${date}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 0);
      setExportMessage('Your storage data has been exported.');
    } catch (error) {
      setExportError(`Storage data could not be exported: ${error.message}`);
    }
  };

  return (
    <section className="placeholder-page">
      <header className="placeholder-header">
        <h1>Settings</h1>
        <p className="page-description">Preferences for this system.</p>
      </header>
      <div className="placeholder-card">
        <h2>Your data</h2>
        <p>Save a JSON copy of the data stored by this app on this device.</p>
        <button
          className="button-primary"
          type="button"
          onClick={exportStorage}
        >
          Export storage data
        </button>
        {exportMessage && (
          <p className="export-message" role="status">
            {exportMessage}
          </p>
        )}
        {exportError && (
          <p className="storage-error" role="alert">
            {exportError}
          </p>
        )}
      </div>
    </section>
  );
}

// Choose which page component to display based on the current navigation state.
function Page({ currentPage, members, onSaveMember, onDeleteMember }) {
  switch (currentPage) {
    // The profile and settings pages don't need member data.
    case 'profile':
      return <Profile />;
    case 'settings':
      return <Settings />;
    case 'activity':
      return <Activity />;
    // The members page needs the member data and its add action.
    // eslint-disable-next-line no-fallthrough
    // Show the member list by default and pass it the data and add action.
    case 'members':
    default:
      return (
        <Members
          members={members}
          onSaveMember={onSaveMember}
          onDeleteMember={onDeleteMember}
        />
      );
  }
}

// Provide buttons for changing the app's current page.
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
      {/* Label the navigation landmark so screen readers can identify it. */}
      <nav className="nav-links" aria-label="Main navigation">
        {[
          ['profile', 'System'],
          ['members', 'Headmates'],
          ['activity', 'Activity'],
          ['settings', 'Settings'],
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

// Find the root HTML element and render the app inside React's StrictMode.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
