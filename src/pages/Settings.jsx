import { useState } from 'react';

export default function Settings({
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
        <p className="page-description">
          Preferences for this {terminology.systemTerm.toLowerCase()}.
        </p>
      </header>
      <div className="settings-cards">
        <section
          className="placeholder-card"
          aria-labelledby="terminology-heading"
        >
          <h2 id="terminology-heading">Terminology</h2>
          <p>Choose the words this app uses for people and the larger group.</p>
          <div className="terminology-settings">
            <label htmlFor="member-term">
              Member term
              <input
                id="member-term"
                onChange={(event) => onMemberTermChange(event.target.value)}
                placeholder="Member"
                type="text"
                value={terminology.memberTerm}
              />
            </label>
            <label htmlFor="system-term">
              System term
              <input
                id="system-term"
                onChange={(event) => onSystemTermChange(event.target.value)}
                placeholder="System"
                type="text"
                value={terminology.systemTerm}
              />
            </label>
          </div>
        </section>
        <section
          className="placeholder-card"
          aria-labelledby="accessibility-heading"
        >
          <h2 id="accessibility-heading">Appearance and accessibility</h2>
          <p>Adjust the text size across the app to make it easier to read.</p>
          <div className="font-size-setting">
            <div className="font-size-setting-heading">
              <label htmlFor="global-font-size">Global font size</label>
              <output htmlFor="global-font-size">{fontSize}px</output>
            </div>
            <input
              aria-valuetext={`${fontSize} pixels`}
              id="global-font-size"
              max="24"
              min="14"
              onChange={(event) => onFontSizeChange(Number(event.target.value))}
              step="2"
              type="range"
              value={fontSize}
            />
            <div aria-hidden="true" className="font-size-range-labels">
              <span>Smaller</span>
              <span>Larger</span>
            </div>
          </div>
          <div className="settings-toggles">
            <SettingToggle
              checked={highContrast}
              description="Strengthen text and interface contrast."
              id="high-contrast"
              onChange={onHighContrastChange}
              title="High contrast"
            />
            <SettingToggle
              checked={darkMode}
              description="Use a dark color scheme throughout the app."
              id="dark-mode"
              onChange={onDarkModeChange}
              title="Dark mode"
            />
          </div>
        </section>
        <section className="placeholder-card" aria-labelledby="data-heading">
          <h2 id="data-heading">Your data</h2>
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
        </section>
      </div>
    </section>
  );
}

function SettingToggle({ checked, description, id, onChange, title }) {
  return (
    <label className="settings-toggle" htmlFor={id}>
      <span className="settings-toggle-copy">
        <strong>{title}</strong>
        <small>{description}</small>
      </span>
      <input
        checked={checked}
        id={id}
        onChange={(event) => onChange(event.target.checked)}
        role="switch"
        type="checkbox"
      />
      <span aria-hidden="true" className="settings-toggle-control" />
    </label>
  );
}
