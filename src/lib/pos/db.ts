import type { Persisted } from "@/lib/pos/types";

const DB_NAME = "bashayer-alkhair";
const STORE = "kv";
const KEY = "pos-v1";
const LS_KEY = "bashayer-alkhair-pos-v1";

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbGet(): Promise<unknown> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readonly");
    const req = tx.objectStore(STORE).get(KEY);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbSet(value: Persisted): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).put(value, KEY);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function loadPersisted(): Promise<unknown> {
  try {
    if (typeof indexedDB !== "undefined") {
      const value = await idbGet();
      if (value) return value;
    }
  } catch {
    /* fall through */
  }
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as unknown;
  } catch {
    return null;
  }
}

export async function savePersisted(value: Persisted): Promise<void> {
  try {
    if (typeof indexedDB !== "undefined") {
      await idbSet(value);
      return;
    }
  } catch {
    /* try localStorage */
  }
  localStorage.setItem(LS_KEY, JSON.stringify(value));
}
