import AsyncStorage from '@react-native-async-storage/async-storage';

import type { AvatarTone } from '@/components/ui/avatar';
import type { ProfileTagProfile } from '@/components/ui/profile-tag';

/**
 * Local persistence for users and the current session.
 * AsyncStorage maps to `localStorage` on web and to native storage on iOS/Android.
 * DEMO ONLY: passwords are stored in plain text — replace with real authentication.
 */

export type StoredUser = {
  id: string;
  name: string;
  email: string;
  password: string;
  profile: ProfileTagProfile;
  tone: AvatarTone;
};

export type User = Omit<StoredUser, 'password'>;

const USERS_KEY = 'bella-data:users';
const SESSION_KEY = 'bella-data:session';

const SEED_USERS: StoredUser[] = [
  {
    id: '1',
    name: 'Jessica',
    email: 'jessica.bella-data@example.com',
    password: 'Password123@',
    profile: 'administrator',
    tone: 'lavender',
  },
  {
    id: '2',
    name: 'Rafael',
    email: 'rafael.bella-data@example.com',
    password: 'Password123@',
    profile: 'professional',
    tone: 'blue',
  },
  {
    id: '3',
    name: 'Bruno',
    email: 'bruno.bella-data@example.com',
    password: 'Password123@',
    profile: 'reception',
    tone: 'amber',
  },
];

function toPublic({ password: _password, ...user }: StoredUser): User {
  return user;
}

async function readUsers(): Promise<StoredUser[]> {
  const raw = await AsyncStorage.getItem(USERS_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as StoredUser[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    } catch {
      // fall through and re-seed corrupted data
    }
  }
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(SEED_USERS));
  return SEED_USERS;
}

export async function listUsers(): Promise<User[]> {
  return (await readUsers()).map(toPublic);
}

/** Returns the user on valid credentials (and starts a session), otherwise `null`. */
export async function signIn(email: string, password: string): Promise<User | null> {
  const normalized = email.trim().toLowerCase();
  const match = (await readUsers()).find(
    (user) => user.email.toLowerCase() === normalized && user.password === password,
  );
  if (!match) return null;
  await AsyncStorage.setItem(SESSION_KEY, match.id);
  return toPublic(match);
}

export async function signOut(): Promise<void> {
  await AsyncStorage.removeItem(SESSION_KEY);
}

export async function getSessionUser(): Promise<User | null> {
  const id = await AsyncStorage.getItem(SESSION_KEY);
  if (!id) return null;
  const match = (await readUsers()).find((user) => user.id === id);
  return match ? toPublic(match) : null;
}

export type NewUserInput = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  profile: ProfileTagProfile;
};

export type CreateUserResult =
  | { ok: true; user: User }
  | { ok: false; reason: 'forbidden' | 'email-taken' };

const TONES: AvatarTone[] = ['lavender', 'rose', 'blue', 'amber'];

/**
 * Creates a user. Only an administrator session may do this — enforced here,
 * not just by hiding the "+" button in the UI.
 */
export async function createUser(input: NewUserInput): Promise<CreateUserResult> {
  const session = await getSessionUser();
  if (!session || session.profile !== 'administrator') return { ok: false, reason: 'forbidden' };

  const users = await readUsers();
  const email = input.email.trim().toLowerCase();
  if (users.some((user) => user.email.toLowerCase() === email)) {
    return { ok: false, reason: 'email-taken' };
  }

  const created: StoredUser = {
    id: String(Date.now()),
    name: `${input.firstName.trim()} ${input.lastName.trim()}`,
    email,
    password: input.password,
    profile: input.profile,
    tone: TONES[users.length % TONES.length],
  };
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify([...users, created]));
  return { ok: true, user: toPublic(created) };
}

export async function getUser(id: string): Promise<User | null> {
  const match = (await readUsers()).find((user) => user.id === id);
  return match ? toPublic(match) : null;
}

export type UpdateUserInput = Omit<NewUserInput, 'password'> & {
  /** Blank/undefined keeps the current password. */
  password?: string;
};

export type MutateUserResult =
  | { ok: true }
  | { ok: false; reason: 'forbidden' | 'email-taken' | 'not-found' | 'last-admin' | 'self' };

async function requireAdmin(): Promise<User | null> {
  const session = await getSessionUser();
  return session?.profile === 'administrator' ? session : null;
}

/**
 * Edits a user. Administrators can edit anyone; everyone else only themselves,
 * and they cannot change their own profile (cargo).
 */
export async function updateUser(id: string, input: UpdateUserInput): Promise<MutateUserResult> {
  const session = await getSessionUser();
  if (!session) return { ok: false, reason: 'forbidden' };
  const isAdmin = session.profile === 'administrator';
  if (!isAdmin && session.id !== id) return { ok: false, reason: 'forbidden' };
  const users = await readUsers();
  const target = users.find((user) => user.id === id);
  if (!target) return { ok: false, reason: 'not-found' };

  const email = input.email.trim().toLowerCase();
  if (users.some((user) => user.id !== id && user.email.toLowerCase() === email)) {
    return { ok: false, reason: 'email-taken' };
  }
  const profile = isAdmin ? input.profile : target.profile;
  const admins = users.filter((user) => user.profile === 'administrator');
  if (target.profile === 'administrator' && profile !== 'administrator' && admins.length === 1) {
    return { ok: false, reason: 'last-admin' };
  }

  const next = users.map((user) =>
    user.id === id
      ? {
          ...user,
          name: `${input.firstName.trim()} ${input.lastName.trim()}`,
          email,
          profile,
          password: input.password ? input.password : user.password,
        }
      : user,
  );
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(next));
  return { ok: true };
}

/** Deletes a user. Administrators only; an administrator cannot delete themselves. */
export async function deleteUser(id: string): Promise<MutateUserResult> {
  const admin = await requireAdmin();
  if (!admin) return { ok: false, reason: 'forbidden' };
  if (admin.id === id) return { ok: false, reason: 'self' };
  const users = await readUsers();
  if (!users.some((user) => user.id === id)) return { ok: false, reason: 'not-found' };
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users.filter((user) => user.id !== id)));
  return { ok: true };
}
