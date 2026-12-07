import { useEffect, useState } from 'react';

const SYSTEM_PROFILE_STORAGE_KEY = 'systemProfile';
const DEFAULT_SYSTEM_PROFILE = {
  name: '',
  pronouns: '',
  description: '',
  tag: '',
  avatarUrl: '',
  color: '#c47092',
};
const COLOR_PATTERN = /^#[\da-f]{6}$/i;

function loadSystemProfile() {
  try {
    const savedProfile = localStorage.getItem(SYSTEM_PROFILE_STORAGE_KEY);
    if (savedProfile === null) {
      return { profile: DEFAULT_SYSTEM_PROFILE, error: '', dirty: false };
    }

    const parsedProfile = JSON.parse(savedProfile);
    if (
      !parsedProfile ||
      typeof parsedProfile !== 'object' ||
      Array.isArray(parsedProfile)
    ) {
      throw new Error('saved system profile data is invalid');
    }

    return {
      profile: {
        name: typeof parsedProfile.name === 'string' ? parsedProfile.name : '',
        pronouns:
          typeof parsedProfile.pronouns === 'string'
            ? parsedProfile.pronouns
            : '',
        description:
          typeof parsedProfile.description === 'string'
            ? parsedProfile.description
            : '',
        tag: typeof parsedProfile.tag === 'string' ? parsedProfile.tag : '',
        avatarUrl:
          typeof parsedProfile.avatarUrl === 'string'
            ? parsedProfile.avatarUrl
            : '',
        color:
          typeof parsedProfile.color === 'string' &&
          COLOR_PATTERN.test(parsedProfile.color)
            ? parsedProfile.color
            : DEFAULT_SYSTEM_PROFILE.color,
      },
      error: '',
      dirty: false,
    };
  } catch (error) {
    return {
      profile: DEFAULT_SYSTEM_PROFILE,
      error: `System profile could not be loaded: ${error.message}`,
      dirty: false,
    };
  }
}

export default function useSystemProfile() {
  const [profileState, setProfileState] = useState(loadSystemProfile);
  const { profile } = profileState;

  useEffect(() => {
    if (!profileState.dirty) return;

    try {
      localStorage.setItem(SYSTEM_PROFILE_STORAGE_KEY, JSON.stringify(profile));
      setProfileState((currentState) =>
        currentState.error ? { ...currentState, error: '' } : currentState,
      );
    } catch (error) {
      setProfileState((currentState) => ({
        ...currentState,
        error: `System profile could not be saved: ${error.message}`,
      }));
    }
  }, [profileState.dirty, profile]);

  const updateSystemProfile = (updates) => {
    setProfileState((currentState) => ({
      ...currentState,
      profile: { ...currentState.profile, ...updates },
      error: '',
      dirty: true,
    }));
  };

  return {
    profile,
    error: profileState.error,
    updateSystemProfile,
  };
}
