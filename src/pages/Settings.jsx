import { useState } from 'react';

export default function Settings() {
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
