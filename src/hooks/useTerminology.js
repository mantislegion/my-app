import { useEffect, useState } from 'react';

const MEMBER_TERM_STORAGE_KEY = 'memberTerm';
const SYSTEM_TERM_STORAGE_KEY = 'systemTerm';

function loadTerminology() {
  try {
    return {
      memberTerm:
        localStorage.getItem(MEMBER_TERM_STORAGE_KEY)?.trim() || 'Member',
      systemTerm:
        localStorage.getItem(SYSTEM_TERM_STORAGE_KEY)?.trim() || 'System',
      error: '',
    };
  } catch (error) {
    return {
      memberTerm: 'Member',
      systemTerm: 'System',
      error: `Terminology preferences could not be loaded: ${error.message}`,
    };
  }
}

export function capitalizeTerm(term) {
  const trimmed = term.trim();
  return trimmed ? trimmed[0].toUpperCase() + trimmed.slice(1) : '';
}

export function pluralizeTerm(term) {
  const trimmed = term.trim();
  if (!trimmed) return '';
  if (/s$/i.test(trimmed)) return trimmed;
  if (/y$/i.test(trimmed)) return `${trimmed.slice(0, -1)}ies`;
  return `${trimmed}s`;
}

export default function useTerminology() {
  const [terminology, setTerminology] = useState(loadTerminology);

  useEffect(() => {
    try {
      localStorage.setItem(MEMBER_TERM_STORAGE_KEY, terminology.memberTerm);
      localStorage.setItem(SYSTEM_TERM_STORAGE_KEY, terminology.systemTerm);
      setTerminology((currentTerminology) =>
        currentTerminology.error
          ? { ...currentTerminology, error: '' }
          : currentTerminology,
      );
    } catch (error) {
      setTerminology((currentTerminology) => ({
        ...currentTerminology,
        error: `Terminology preferences could not be saved: ${error.message}`,
      }));
    }
  }, [terminology.memberTerm, terminology.systemTerm]);

  return {
    ...terminology,
    setMemberTerm: (memberTerm) =>
      setTerminology((currentTerminology) => ({
        ...currentTerminology,
        memberTerm: memberTerm.trim() || 'Member',
      })),
    setSystemTerm: (systemTerm) =>
      setTerminology((currentTerminology) => ({
        ...currentTerminology,
        systemTerm: systemTerm.trim() || 'System',
      })),
  };
}
