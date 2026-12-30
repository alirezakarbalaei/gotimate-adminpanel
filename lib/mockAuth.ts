// Mock authentication service backed by localStorage.
// Replaces all calls to the original backend while keeping the same flows.

import type {
  AuthResult,
  LoginValues,
  MockUser,
  PublicUser,
  RegisterValues,
} from "./types";

const USERS_KEY = "gotimate_mock_users";
const PENDING_EMAIL_KEY = "gotimate_pending_email";
const RECOVERY_EMAIL_KEY = "gotimate_recovery_email";

const SEED_USERS: MockUser[] = [
  {
    id: "user-demo",
    first_name: "Demo",
    last_name: "User",
    email: "demo@gotimate.com",
    password: "Demo@1234",
    verified: true,
    twoFA: false,
  },
  {
    id: "user-twofa",
    first_name: "Two",
    last_name: "Factor",
    email: "2fa@gotimate.com",
    password: "Demo@1234",
    verified: true,
    twoFA: true,
  },
];

export interface MockAuthError extends Error {
  code: string;
}

const hasStorage = () => typeof window !== "undefined" && !!window.localStorage;

const makeError = (code: string): MockAuthError => {
  const error = new Error(String(code)) as MockAuthError;
  error.code = String(code);
  return error;
};

const normalizeEmail = (email = "") => String(email).trim().toLowerCase();

const isSixDigitCode = (value: unknown) => /^\d{6}$/.test(String(value ?? ""));

const readUsers = (): MockUser[] => {
  if (!hasStorage()) return [...SEED_USERS];
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    if (!raw) {
      window.localStorage.setItem(USERS_KEY, JSON.stringify(SEED_USERS));
      return [...SEED_USERS];
    }
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? (parsed as MockUser[])
      : [...SEED_USERS];
  } catch {
    return [...SEED_USERS];
  }
};

const writeUsers = (users: MockUser[]) => {
  if (!hasStorage()) return;
  try {
    window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch {
    // Ignore storage quota/privacy errors in mock mode.
  }
};

const readItem = (key: string): string | null => {
  if (!hasStorage()) return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
};

const writeItem = (key: string, value: string | null | undefined) => {
  if (!hasStorage()) return;
  try {
    if (value === null || value === undefined) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, String(value));
    }
  } catch {
    // Ignore storage errors in mock mode.
  }
};

const createId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `user-${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

const createMockToken = (user: MockUser) => {
  const payload = JSON.stringify({
    sub: user.id,
    email: user.email,
    iat: Math.floor(Date.now() / 1000),
  });
  let encoded = payload;
  if (typeof btoa === "function") {
    encoded = btoa(payload);
  }
  return `mock.${encoded}.signature`;
};

const toPublicUser = (user: MockUser): PublicUser => ({
  id: user.id,
  first_name: user.first_name,
  last_name: user.last_name,
  email: user.email,
  verified: user.verified,
  twoFA: user.twoFA,
});

export const register = (values: Partial<RegisterValues> = {}) => {
  const email = normalizeEmail(values.email);
  if (!email || !values.password) throw makeError("100001");

  const users = readUsers();
  if (users.some((user) => normalizeEmail(user.email) === email)) {
    throw makeError("100003");
  }

  const newUser: MockUser = {
    id: createId(),
    first_name: values.first_name || "",
    last_name: values.last_name || "",
    email,
    password: values.password,
    verified: false,
    twoFA: false,
  };

  writeUsers([...users, newUser]);
  writeItem(PENDING_EMAIL_KEY, email);

  return { user: toPublicUser(newUser) };
};

export const requestOtp = (email: string | undefined, subject: string) => {
  const normalized = normalizeEmail(email);

  if (subject === "Recovery Password") {
    const user = readUsers().find(
      (item) => normalizeEmail(item.email) === normalized
    );
    if (!user) throw makeError("100010");
    writeItem(RECOVERY_EMAIL_KEY, normalized);
    return true;
  }

  if (normalized) {
    writeItem(PENDING_EMAIL_KEY, normalized);
  }
  return true;
};

export const login = (values: Partial<LoginValues> = {}): AuthResult => {
  const email = normalizeEmail(values.email);
  const users = readUsers();
  const user = users.find((item) => normalizeEmail(item.email) === email);

  if (!user || user.password !== values.password) {
    throw makeError("100005");
  }

  if (!user.verified) {
    writeItem(PENDING_EMAIL_KEY, email);
    throw makeError("100008");
  }

  if (user.twoFA && !isSixDigitCode(values.twoFA_token)) {
    throw makeError("100007");
  }

  return {
    access_token: createMockToken(user),
    user: toPublicUser(user),
  };
};

export const verifyEmail = (token: string) => {
  if (!isSixDigitCode(token)) throw makeError("100013");

  const users = readUsers();
  const pendingEmail = normalizeEmail(readItem(PENDING_EMAIL_KEY) || "");

  let index = pendingEmail
    ? users.findIndex((user) => normalizeEmail(user.email) === pendingEmail)
    : -1;

  if (index === -1) {
    // Fall back to the most recently registered unverified account.
    for (let i = users.length - 1; i >= 0; i -= 1) {
      if (!users[i].verified) {
        index = i;
        break;
      }
    }
  }

  if (index === -1) throw makeError("100013");

  users[index] = { ...users[index], verified: true };
  writeUsers(users);
  writeItem(PENDING_EMAIL_KEY, null);
  return true;
};

export const verifyRecoveryOtp = (token: string) => {
  if (!isSixDigitCode(token)) throw makeError("100013");
  if (!readItem(RECOVERY_EMAIL_KEY)) throw makeError("100010");
  return true;
};

export const resetPassword = (
  values: { email?: string; password?: string } = {}
) => {
  const email = normalizeEmail(
    values.email || readItem(RECOVERY_EMAIL_KEY) || ""
  );
  const password = values.password;

  if (!email) throw makeError("100010");
  if (!password) throw makeError("100001");

  const users = readUsers();
  const index = users.findIndex(
    (user) => normalizeEmail(user.email) === email
  );
  if (index === -1) throw makeError("100010");

  users[index] = { ...users[index], password, verified: true };
  writeUsers(users);
  writeItem(RECOVERY_EMAIL_KEY, null);
  return true;
};

export const getRecoveryEmail = () => readItem(RECOVERY_EMAIL_KEY) || "";
