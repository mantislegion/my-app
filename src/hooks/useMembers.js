import { useEffect, useState } from 'react';

const MEMBERS_STORAGE_KEY = 'members';
const AVATAR_COLOR_PATTERN = /^#[\da-f]{6}$/i;

function loadSavedMembers() {
  try {
    const savedMembers = localStorage.getItem(MEMBERS_STORAGE_KEY);
    if (savedMembers === null) {
      return { members: [], error: '', dirty: false };
    }

    const parsedMembers = JSON.parse(savedMembers);
    if (!Array.isArray(parsedMembers)) {
      throw new Error('saved member data is not a list');
    }

    const members = parsedMembers.map((member) => {
      if (!member || typeof member !== 'object' || member.id == null) {
        throw new Error('Saved member data contains an invalid entry.');
      }

      return {
        id: member.id,
        name: typeof member.name === 'string' ? member.name : '',
        details: typeof member.details === 'string' ? member.details : '',
        roles: typeof member.roles === 'string' ? member.roles : '',
        pronouns: typeof member.pronouns === 'string' ? member.pronouns : '',
        avatarColor:
          typeof member.avatarColor === 'string' &&
          AVATAR_COLOR_PATTERN.test(member.avatarColor)
            ? member.avatarColor
            : '',
      };
    });

    return { members, error: '', dirty: false };
  } catch (error) {
    return {
      members: [],
      error: `Saved members could not be loaded: ${error.message}`,
      dirty: false,
    };
  }
}

export default function useMembers() {
  const [memberState, setMemberState] = useState(loadSavedMembers);
  const { members } = memberState;

  useEffect(() => {
    if (!memberState.dirty) return;

    try {
      localStorage.setItem(MEMBERS_STORAGE_KEY, JSON.stringify(members));
      setMemberState((currentState) =>
        currentState.error ? { ...currentState, error: '' } : currentState,
      );
    } catch (error) {
      setMemberState((currentState) => ({
        ...currentState,
        error: `Members could not be saved: ${error.message}`,
      }));
    }
  }, [memberState.dirty, members]);

  const saveMember = (member, existingId) => {
    setMemberState((currentState) => ({
      ...currentState,
      members:
        existingId == null
          ? [...currentState.members, { ...member, id: crypto.randomUUID() }]
          : currentState.members.map((currentMember) =>
              currentMember.id === existingId
                ? { ...currentMember, ...member }
                : currentMember,
            ),
      dirty: true,
    }));
  };

  const deleteMember = (id) => {
    // add pop-up confirmation here in the future
    setMemberState((currentState) => ({
      ...currentState,
      members: currentState.members.filter((member) => member.id !== id),
      dirty: true,
    }));
  };

  return {
    members,
    error: memberState.error,
    saveMember,
    deleteMember,
  };
}
