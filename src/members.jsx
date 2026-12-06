import './member.css';

const AVATAR_COLORS = ['#d9c6eb', '#edc4d5', '#c0dce5', '#cde1c7', '#eed6aa'];

function getAvatarTone(name) {
  return (
    [...name].reduce((total, character) => total + character.charCodeAt(0), 0) %
    AVATAR_COLORS.length
  );
}

function isValidAvatarColor(color) {
  return typeof color === 'string' && /^#[\da-f]{6}$/i.test(color);
}

export function getDefaultAvatarColor(name) {
  return AVATAR_COLORS[getAvatarTone(name)];
}

export function MemberAvatar({ name, color }) {
  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
  const tone = getAvatarTone(name);
  const hasCustomColor = isValidAvatarColor(color);
  const luminance = hasCustomColor
    ? color
        .slice(1)
        .match(/.{2}/g)
        .map((channel) => parseInt(channel, 16) / 255)
        .map((channel) =>
          channel <= 0.04045
            ? channel / 12.92
            : ((channel + 0.055) / 1.055) ** 2.4,
        )
        .reduce(
          (total, channel, index) =>
            total + channel * [0.2126, 0.7152, 0.0722][index],
          0,
        )
    : 1;

  return (
    <span
      aria-hidden="true"
      className={`member-avatar ${hasCustomColor ? 'member-avatar-custom' : `member-avatar-${tone}`}`}
      style={
        hasCustomColor
          ? {
              background: color,
              color: luminance > 0.179 ? '#000000' : '#ffffff',
            }
          : undefined
      }
    >
      {initials}
    </span>
  );
}

export function MemberRoleTags({ roles = '', compact = false }) {
  const roleTags = roles
    .split(/[,;]+/)
    .map((role) => role.trim())
    .filter(Boolean);
  const visibleRoles = compact ? roleTags.slice(0, 2) : roleTags;

  if (!roleTags.length) return null;

  return (
    <div className="member-role-tags">
      {visibleRoles.map((role, index) => (
        <span className="member-role-tag" key={`${role}-${index}`}>
          {role}
        </span>
      ))}
      {compact && roleTags.length > visibleRoles.length && (
        <span className="member-role-tag member-role-overflow">
          +{roleTags.length - visibleRoles.length}
        </span>
      )}
    </div>
  );
}

export default function Member({
  name,
  roles = '',
  avatarColor,
  pronouns,
  onActive,
  onView,
  term = 'Member',
}) {
  return (
    <article className="member-card">
      <div
        aria-haspopup="dialog"
        aria-label={`View ${name} ${term.toLowerCase()} card`}
        className="member-card-content"
        onClick={onView}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onView();
          }
        }}
        role="button"
        tabIndex={0}
      >
        <div className="member-card-top">
          <MemberAvatar color={avatarColor} name={name} />
          <div className="member-card-heading">
            <h2>{name}</h2>
            {pronouns && <span className="member-pronouns">{pronouns}</span>}
          </div>
          <span aria-hidden="true" className="member-card-chevron" />
        </div>
        <MemberRoleTags compact roles={roles} />
      </div>
      <div className="member-actions">
        <button type="button" onClick={onActive}>
          Start Activity
        </button>
      </div>
    </article>
  );
}
