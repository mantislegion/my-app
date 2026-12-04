import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import Member from './members.jsx';

function App() {
  const [page, setPage] = useState('members');
  const [members, setMembers] = useState([
    { id: 1, name: 'Placeholder', details: 'remove this' }
  ]);
  const addMember = () => {
    setMembers((currentMembers) => [
      ...currentMembers,
      {
        id: currentMembers.length + 1,
        name: 'New Member',
        details: 'Details for the new member.',
      },
    ]);
  };

  return (
    <main>
      <Navbar currentPage={page} onNavigate={setPage} />
      <Page currentPage={page} members={members} onAddMember={addMember} />
    </main>
  );
}

function Members({ members, onAddMember }) {
  return (
    <section aria-labelledby="members-heading">
      <header>
        <h1 id="members-heading">Members</h1>
        <button type="button" onClick={onAddMember}>
          Create member
        </button>
      </header>
      <div id="members-list">
        {members.map((member) => (
          <Member key={member.id} name={member.name} details={member.details} />
        ))}
      </div>
    </section>
  );
}

function Profile() {
  return (
    <>
      <header>
        <h1>Profile</h1>
      </header>
      <div>
        <p>placeholder content</p>
      </div>
    </>
  );
}

function Settings() {
  return (
    <>
      <header>
        <h1>Settings</h1>
      </header>
      <div>
        <p>placeholder content</p>
      </div>
    </>
  );
}

function Page({ currentPage, members, onAddMember }) {
  switch (currentPage) {
    case 'profile':
      return <Profile />;
    case 'settings':
      return <Settings />;
    case 'members':
    default:
      return <Members members={members} onAddMember={onAddMember} />;
  }
}

function Navbar({ currentPage, onNavigate }) {
  return (
    <>
      <nav aria-label="Main navigation">
        <button
          type="button"
          aria-current={currentPage === 'members' ? 'page' : undefined}
          onClick={() => onNavigate('members')}
        >
          Members
        </button>
        <button
          type="button"
          aria-current={currentPage === 'profile' ? 'page' : undefined}
          onClick={() => onNavigate('profile')}
        >
          Profile
        </button>
        <button
          type="button"
          aria-current={currentPage === 'settings' ? 'page' : undefined}
          onClick={() => onNavigate('settings')}
        >
          Settings
        </button>
      </nav>
    </>
  );
}
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
