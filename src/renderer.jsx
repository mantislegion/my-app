import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './app.css';
import './navbar.css';
import './members.css';
import './placeholder.css';
import Page from './pages/Page.jsx';
import useMembers from './hooks/useMembers.js';
import useSystemProfile from './hooks/useSystemProfile.js';
import useFontSize from './hooks/useFontSize.js';
import useDisplayPreferences from './hooks/useDisplayPreferences.js';
import useTerminology, {
  capitalizeTerm,
  pluralizeTerm,
} from './hooks/useTerminology.js';

const NAV_ITEMS = [
  ['profile', null],
  ['members', null],
  ['activity', 'Activity'],
  ['journal', 'Journal'],
  ['settings', 'Settings'],
];

function App() {
  const [page, setPage] = useState('members');
  const { members, error, saveMember, deleteMember } = useMembers();
  const {
    profile: systemProfile,
    error: systemProfileError,
    updateSystemProfile,
  } = useSystemProfile();
  const { fontSize, setFontSize, error: fontSizeError } = useFontSize();
  const {
    darkMode,
    highContrast,
    setDarkMode,
    setHighContrast,
    error: displayPreferencesError,
  } = useDisplayPreferences();
  const {
    memberTerm,
    systemTerm,
    setMemberTerm,
    setSystemTerm,
    error: terminologyError,
  } = useTerminology();
  const terminology = { memberTerm, systemTerm };
  const navItems = NAV_ITEMS.map(([page, label]) => [
    page,
    page === 'profile'
      ? capitalizeTerm(systemTerm)
      : page === 'members'
        ? capitalizeTerm(pluralizeTerm(memberTerm))
        : label,
  ]);

  return (
    <div className="app-shell">
      <Navbar currentPage={page} navItems={navItems} onNavigate={setPage} />
      <main className="app-content">
        {error && (
          <p className="storage-error" role="alert">
            {error}
          </p>
        )}
        {systemProfileError && (
          <p className="storage-error" role="alert">
            {systemProfileError}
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
        {terminologyError && (
          <p className="storage-error" role="alert">
            {terminologyError}
          </p>
        )}
        <Page
          currentPage={page}
          systemProfile={systemProfile}
          onSystemProfileChange={updateSystemProfile}
          members={members}
          onSaveMember={saveMember}
          onDeleteMember={deleteMember}
          fontSize={fontSize}
          onFontSizeChange={setFontSize}
          darkMode={darkMode}
          onDarkModeChange={setDarkMode}
          highContrast={highContrast}
          onHighContrastChange={setHighContrast}
          terminology={terminology}
          onMemberTermChange={setMemberTerm}
          onSystemTermChange={setSystemTerm}
          navItems={navItems}
        />
      </main>
    </div>
  );
}

function Navbar({ currentPage, onNavigate, navItems }) {
  return (
    <aside className="sidebar">
      <header className="sidebar-header">
        <h1>Headmates</h1>
        <p className="sidebar-description">
          A {capitalizeTerm(navItems[0][1])} app
        </p>
      </header>
      <input
        className="member-switcher"
        type="text" //make this options not text
        placeholder="Switch member (wip)"
        aria-label="Switch member"
      />
      <nav className="nav-links" aria-label="Main navigation">
        {navItems.map(([page, label]) => (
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
