import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto'; // para crear identficadores aleatorios y contraseñas
import { fileURLToPath } from 'node:url';

//calcula la ruta al archivo que contiene los usuarios en la carpeta data
const fileName = fileURLToPath(import.meta.url);
const dirName = path.dirname(fileName);
const DEFAULT_FILE = path.join(dirName, '..', 'data', 'users.json');

export function createUserService(filePath = DEFAULT_FILE) {
  let writeQueue = Promise.resolve();

  //crea una cola de escritura para evitar conflictos al escribir en el archivo de usuarios
  function enqueueWrite(task) {
    const next = writeQueue.then(task, task);
    writeQueue = next.catch(() => {});
    return next;
  }


  async function ensureFile() {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    try {
      await fs.access(filePath);
    } catch {
      await fs.writeFile(filePath, '[]', 'utf8');
    }
  }

  async function readUsers() {
    await ensureFile();
    const raw = await fs.readFile(filePath, 'utf8');
    if (!raw.trim()) return [];
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  }

  async function writeUsers(users) {
    await ensureFile();
    const tmp = `${filePath}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(users, null, 2), 'utf8');
    await fs.rename(tmp, filePath);
  }

  function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
    const derived = crypto.scryptSync(password, salt, 64).toString('hex');
    return `${salt}:${derived}`;
  }

  function verifyPassword(password, stored) {
    if (!stored || !stored.includes(':')) return false;
    const [salt, hex] = stored.split(':');
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(hex, 'hex');
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  }

  function toPublicUser(user) {
    const { passwordHash, ...safeUser } = user;
    return safeUser;
  }

  async function registerUser({ username, password, nickname, avatarColor = '#ffffff', bestScore = 0 }) {
    const normalizedUsername = String(username ?? '').trim().toLowerCase();
    const cleanNickname = String(nickname ?? username ?? '').trim();

    if (!normalizedUsername || !password) {
      return { error: 'Faltan username o password', status: 400 };
    }

    return enqueueWrite(async () => {
      const users = await readUsers();
      if (users.some((u) => u.username === normalizedUsername)) {
        return { error: 'El usuario ya existe', status: 409 };
      }

      const now = new Date().toISOString();
      const user = {
        id: crypto.randomUUID(),
        username: normalizedUsername,
        nickname: cleanNickname,
        passwordHash: hashPassword(password),
        avatarColor,
        bestScore: Number(bestScore) || 0,
        createdAt: now,
        updatedAt: now
      };

      users.push(user);
      await writeUsers(users);
      return { user: toPublicUser(user), status: 201 };
    });
  }

  async function loginUser({ username, password }) {
    const normalizedUsername = String(username ?? '').trim().toLowerCase();
    if (!normalizedUsername || !password) {
      return { error: 'Faltan credenciales', status: 400 };
    }

    const users = await readUsers();
    const user = users.find((u) => u.username === normalizedUsername);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return { error: 'Credenciales incorrectas', status: 401 };
    }

    return { user: toPublicUser(user), status: 200 };
  }

  async function getUserById(id) {
    const users = await readUsers();
    const user = users.find((u) => u.id === id);
    if (!user) return null;
    return toPublicUser(user);
  }

  async function updateUser(id, { nickname, avatarColor, bestScore }) {
    return enqueueWrite(async () => {
      const users = await readUsers();
      const idx = users.findIndex((u) => u.id === id);
      if (idx === -1) return { error: 'Usuario no encontrado', status: 404 };

      const current = users[idx];
      if (nickname !== undefined) {
        const trimmed = String(nickname).trim();
        if (!trimmed) return { error: 'El nickname no puede estar vacío', status: 400 };
        current.nickname = trimmed;
      }
      if (avatarColor !== undefined) current.avatarColor = avatarColor;
      if (bestScore !== undefined) {
        if (!Number.isFinite(Number(bestScore)) || Number(bestScore) < 0) {
          return { error: 'Puntuación inválida', status: 400 };
        }
        current.bestScore = Number(bestScore);
      }
      current.updatedAt = new Date().toISOString();

      users[idx] = current;
      await writeUsers(users);
      return { user: toPublicUser(current), status: 200 };
    });
  }

  async function deleteUser(id) {
    return enqueueWrite(async () => {
      const users = await readUsers();
      const idx = users.findIndex((u) => u.id === id);
      if (idx === -1) return { error: 'Usuario no encontrado', status: 404 };

      const [removed] = users.splice(idx, 1);
      await writeUsers(users);
      return { user: toPublicUser(removed), status: 200 };
    });
  }

  return { registerUser, loginUser, getUserById, updateUser, deleteUser };
}
