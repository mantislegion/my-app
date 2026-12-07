import { capitalizeTerm } from '../hooks/useTerminology.js';
import MarkdownText from '../MarkdownText.jsx';

export default function Profile({ terminology, profile, onProfileChange }) {
  const systemTerm = capitalizeTerm(terminology.systemTerm);

  return (
    <section
      className="placeholder-page"
      aria-labelledby="system-profile-heading"
    >
      <header className="placeholder-header">
        <h1 id="system-profile-heading">{systemTerm} profile</h1>
        <p className="page-description">
          Edit your {terminology.systemTerm.toLowerCase()} details. Changes save
          automatically on this device.
        </p>
      </header>
      <section
        className="placeholder-card system-profile-card"
        aria-labelledby="system-details-heading"
      >
        <h2 id="system-details-heading">{systemTerm} details</h2>
        <div className="system-profile-fields">
          <label htmlFor="system-name">
            {systemTerm} name
            <input
              autoComplete="nickname"
              id="system-name"
              onChange={(event) =>
                onProfileChange({ name: event.target.value })
              }
              placeholder="Name"
              value={profile.name}
            />
          </label>
          <label htmlFor="system-pronouns">
            Pronouns
            <input
              id="system-pronouns"
              onChange={(event) =>
                onProfileChange({ pronouns: event.target.value })
              }
              placeholder="e.g. they/them"
              value={profile.pronouns}
            />
          </label>
          <label htmlFor="system-tag">
            System tag
            <input
              id="system-tag"
              maxLength={5}
              onChange={(event) => onProfileChange({ tag: event.target.value })}
              placeholder="Up to 5 characters"
              value={profile.tag}
            />
          </label>
          <label htmlFor="system-description">
            Description
            <textarea
              id="system-description"
              onChange={(event) =>
                onProfileChange({ description: event.target.value })
              }
              placeholder={`A little about your ${terminology.systemTerm.toLowerCase()}`}
              rows={4}
              value={profile.description}
            />
            <small className="markdown-hint">
              Markdown formatting supported.
            </small>
          </label>
          <label htmlFor="system-avatar-url">
            Avatar image URL
            <input
              autoComplete="url"
              id="system-avatar-url"
              onChange={(event) =>
                onProfileChange({ avatarUrl: event.target.value })
              }
              placeholder="https://example.com/image.png"
              type="url"
              value={profile.avatarUrl}
            />
          </label>
          <label htmlFor="system-color">
            {systemTerm} color
            <span className="system-profile-color">
              <input
                id="system-color"
                onChange={(event) =>
                  onProfileChange({ color: event.target.value })
                }
                type="color"
                value={profile.color}
              />
              <span>{profile.color}</span>
            </span>
          </label>
        </div>
        {profile.description.trim() && (
          <div className="markdown-preview">
            <span className="markdown-preview-label">Description preview</span>
            <MarkdownText content={profile.description} />
          </div>
        )}
      </section>
    </section>
  );
}
