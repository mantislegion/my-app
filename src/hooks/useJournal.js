import { useEffect, useState } from 'react';

const JOURNAL_STORAGE_KEY = 'journalEntries';

function loadSavedEntries() {
  try {
    const savedEntries = localStorage.getItem(JOURNAL_STORAGE_KEY);
    if (savedEntries === null) {
      return { entries: [], error: '', dirty: false };
    }

    const parsedEntries = JSON.parse(savedEntries);
    if (!Array.isArray(parsedEntries)) {
      throw new Error('saved journal data is not a list');
    }

    const entries = parsedEntries.map((entry) => {
      if (!entry || typeof entry !== 'object' || entry.id == null) {
        throw new Error('Saved journal data contains an invalid entry.');
      }

      return {
        id: entry.id,
        title: typeof entry.title === 'string' ? entry.title : '',
        body: typeof entry.body === 'string' ? entry.body : '',
        createdAt:
          typeof entry.createdAt === 'string' &&
          !Number.isNaN(Date.parse(entry.createdAt))
            ? entry.createdAt
            : '',
      };
    });

    return { entries, error: '', dirty: false };
  } catch (error) {
    return {
      entries: [],
      error: `Journal entries could not be loaded: ${error.message}`,
      dirty: false,
    };
  }
}

export default function useJournal() {
  const [journalState, setJournalState] = useState(loadSavedEntries);
  const { entries } = journalState;

  useEffect(() => {
    if (!journalState.dirty) return;

    try {
      localStorage.setItem(JOURNAL_STORAGE_KEY, JSON.stringify(entries));
      setJournalState((currentState) =>
        currentState.error ? { ...currentState, error: '' } : currentState,
      );
    } catch (error) {
      setJournalState((currentState) => ({
        ...currentState,
        error: `Journal entries could not be saved: ${error.message}`,
      }));
    }
  }, [journalState.dirty, entries]);

  const addEntry = ({ title, body }) => {
    setJournalState((currentState) => ({
      ...currentState,
      entries: [
        {
          id: crypto.randomUUID(),
          title,
          body,
          createdAt: new Date().toISOString(),
        },
        ...currentState.entries,
      ],
      error: '',
      dirty: true,
    }));
  };

  return {
    entries,
    error: journalState.error,
    addEntry,
  };
}
