import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './app.css';
import './navbar.css';
import './members.css';
import './placeholder.css';
import Page from './pages/Page.jsx';
import useMembers from './hooks/useMembers.js';
import useFontSize from './hooks/useFontSize.js';
import useDisplayPreferences from './hooks/useDisplayPreferences.js';

const NAV_ITEMS = [
  ['profile', 'System'],
  ['members', 'Headmates'],
  ['activity', 'Activity'],
  ['journal', 'Journal'],
  ['settings', 'Settings'],
];

function App() {
  const [page, setPage] = useState('members');
  const { members, error, saveMember, deleteMember } = useMembers();
  const { fontSize, setFontSize, error: fontSizeError } = useFontSize();
  const {
    darkMode,
    highContrast,
    setDarkMode,
    setHighContrast,
    error: displayPreferencesError,
  } = useDisplayPreferences();

  return (
    <div className="app-shell">
      <Navbar currentPage={page} onNavigate={setPage} />
      <main className="app-content">
        {error && (
          <p className="storage-error" role="alert">
            {error}
          </p>
        )}
        {fontSizeError && (
          <p className="storage-error" role="alert">
            {fontSizeError}
          </p>
        )}
        {displayPreferencesError && (
          <p className="storage-error" role="alert">
            {displayPreferencesError}
          </p>
        )}
        <Page
          currentPage={page}
          members={members}
          onSaveMember={saveMember}
          onDeleteMember={deleteMember}
          fontSize={fontSize}
          onFontSizeChange={setFontSize}
          darkMode={darkMode}
          onDarkModeChange={setDarkMode}
          highContrast={highContrast}
          onHighContrastChange={setHighContrast}
        />
      </main>
    </div>
  );
}

function Navbar({ currentPage, onNavigate }) {
  return (
    <aside className="sidebar">
      <nav className="nav-links" aria-label="Main navigation">
        {NAV_ITEMS.map(([page, label]) => (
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
