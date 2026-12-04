import Activity from './Activity.jsx';
import Journal from './Journal.jsx';
import Members from './Members.jsx';
import Profile from './Profile.jsx';
import Settings from './Settings.jsx';

export default function Page({
  currentPage,
  members,
  onSaveMember,
  onDeleteMember,
}) {
  switch (currentPage) {
    case 'profile':
      return <Profile />;
    case 'settings':
      return <Settings />;
    case 'activity':
      return <Activity />;
    case 'journal':
      return <Journal />;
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
