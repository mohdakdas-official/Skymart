const USERS_KEY = "skymart-users";
const SESSION_KEY = "skymart-session";

const getUsers = () => {
  try {
    const users = JSON.parse(localStorage.getItem(USERS_KEY));
    return Array.isArray(users) ? users : [];
  } catch {
    return [];
  }
};

// Derive a password hash using PBKDF2
const hashPassword = async (password, salt) => {
  const encoder = new TextEncoder();

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );

  const hash = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt,
      iterations: 310000,
      hash: "SHA-256",
    },
    key,
    256,
  );

  return Array.from(new Uint8Array(hash))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
};

const createSalt = () => crypto.getRandomValues(new Uint8Array(16));

const saltToString = (salt) =>
  Array.from(salt)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");

const stringToSalt = (value) =>
  new Uint8Array(value.match(/.{2}/g).map((byte) => parseInt(byte, 16)));

// Register
export const registerUser = async (userData) => {
  const users = getUsers();
  const email = userData.email.trim().toLowerCase();

  if (users.some((user) => user.email === email)) {
    throw new Error("An account with this email already exists.");
  }

  const salt = createSalt();
  const passwordHash = await hashPassword(userData.password, salt);

  const newUser = {
    id: crypto.randomUUID(),
    fullName: userData.fullName.trim(),
    email,
    salt: saltToString(salt),
    passwordHash,
  };

  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  return {
    id: newUser.id,
    fullName: newUser.fullName,
    email: newUser.email,
  };
};

// Login
export const loginUser = async (credentials) => {
  const users = getUsers();
  const email = credentials.email.trim().toLowerCase();

  const user = users.find((item) => item.email === email);

  if (!user) {
    throw new Error("Invalid email or password.");
  }

  const salt = stringToSalt(user.salt);
  const passwordHash = await hashPassword(credentials.password, salt);

  if (passwordHash !== user.passwordHash) {
    throw new Error("Invalid email or password.");
  }

  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
  };
};

// Current session
export const getCurrentUser = () => {
  try {
    const session = JSON.parse(localStorage.getItem(SESSION_KEY));

    if (
      !session ||
      typeof session.id !== "string" ||
      typeof session.email !== "string" ||
      typeof session.fullName !== "string"
    ) {
      return null;
    }

    return session;
  } catch {
    return null;
  }
};

// Save session
export const saveSession = (user) => {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
};

// Logout
export const logoutUser = () => {
  localStorage.removeItem(SESSION_KEY);
};
