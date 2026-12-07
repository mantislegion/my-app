import Activity from './Activity.jsx';
import Journal from './Journal.jsx';
import Members from './Members.jsx';
import Profile from './Profile.jsx';
import Settings from './Settings.jsx';

export default function Page({
  currentPage,
  systemProfile,
  onSystemProfileChange,
  members,
  onSaveMember,
  onDeleteMember,
  fontSize,
  onFontSizeChange,
  darkMode,
  onDarkModeChange,
  highContrast,
  onHighContrastChange,
  terminology,
  onMemberTermChange,
  onSystemTermChange,
}) {
  switch (currentPage) {
    case 'profile':
      return (
        <Profile
          terminology={terminology}
          profile={systemProfile}
          onProfileChange={onSystemProfileChange}
        />
      );
    case 'settings':
      return (
        <Settings
          fontSize={fontSize}
          onFontSizeChange={onFontSizeChange}
          darkMode={darkMode}
          onDarkModeChange={onDarkModeChange}
          highContrast={highContrast}
          onHighContrastChange={onHighContrastChange}
          terminology={terminology}
          onMemberTermChange={onMemberTermChange}
          onSystemTermChange={onSystemTermChange}
        />
      );
    case 'activity':
      return <Activity terminology={terminology} />;
    case 'journal':
      return <Journal terminology={terminology} />;
    case 'members':
    default:
      return (
        <Members
          members={members}
          onSaveMember={onSaveMember}
          onDeleteMember={onDeleteMember}
          terminology={terminology}
        />
      );
  }
}
