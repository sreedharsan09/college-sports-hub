import { collectionSeeds } from '../data/seedData';

const wait = (ms = 240) => new Promise((resolve) => setTimeout(resolve, ms));
const clone = (value) => JSON.parse(JSON.stringify(value));

const savedMemory = localStorage.getItem('collegeSportsDemoStore');
const memory = savedMemory ? JSON.parse(savedMemory) : clone(collectionSeeds);

const savedPasswords = localStorage.getItem('collegeSportsDemoPasswords');
const demoPasswords = savedPasswords ? JSON.parse(savedPasswords) : {
  'student@sports.edu': 'sports123',
  'player@sports.edu': 'player123',
  'admin@sports.edu': 'admin123',
};

const persist = () => {
  localStorage.setItem('collegeSportsDemoStore', JSON.stringify(memory));
  localStorage.setItem('collegeSportsDemoPasswords', JSON.stringify(demoPasswords));
};

export async function demoSignIn(email, password, expectedRole) {
  await wait();
  const user = memory.users.find((item) => item.email.toLowerCase() === email.toLowerCase());
  if (!user || demoPasswords[email.toLowerCase()] !== password) {
    throw new Error('Invalid email or password.');
  }
  if (expectedRole && user.role !== expectedRole) {
    throw new Error(`This account is not registered as ${expectedRole}.`);
  }
  localStorage.setItem('collegeSportsUser', JSON.stringify(user));
  return clone(user);
}

export async function demoRegister(payload) {
  await wait();
  if (memory.users.some((item) => item.email.toLowerCase() === payload.email.toLowerCase())) {
    throw new Error('An account with this email already exists.');
  }
  const user = {
    id: crypto.randomUUID(),
    name: payload.name,
    email: payload.email,
    role: payload.role || 'student',
    team: payload.team || 'Free Agent',
    sport: payload.sport || 'Football',
    playerId: payload.playerId || '',
    status: 'Active',
  };
  demoPasswords[payload.email.toLowerCase()] = payload.password;
  memory.users.unshift(user);
  persist();
  localStorage.setItem('collegeSportsUser', JSON.stringify(user));
  return clone(user);
}

export async function demoSignOut() {
  await wait(120);
  localStorage.removeItem('collegeSportsUser');
}

export function demoGetStoredUser() {
  const raw = localStorage.getItem('collegeSportsUser');
  return raw ? JSON.parse(raw) : null;
}

export async function demoList(collectionName) {
  await wait();
  return clone(memory[collectionName] || []);
}

export async function demoCreate(collectionName, payload) {
  await wait();
  const item = { id: crypto.randomUUID(), ...payload };
  memory[collectionName] = [item, ...(memory[collectionName] || [])];
  persist();
  return clone(item);
}

export async function demoUpdate(collectionName, id, payload) {
  await wait();
  memory[collectionName] = (memory[collectionName] || []).map((item) =>
    item.id === id ? { ...item, ...payload } : item,
  );
  persist();
  return clone(memory[collectionName].find((item) => item.id === id));
}

export async function demoRemove(collectionName, id) {
  await wait();
  memory[collectionName] = (memory[collectionName] || []).filter((item) => item.id !== id);
  persist();
  return true;
}
