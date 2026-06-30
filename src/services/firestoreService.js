import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { db, hasFirebaseConfig } from '../firebase/config';
import { demoCreate, demoList, demoRemove, demoUpdate } from './demoStore';

export async function listCollection(collectionName, sortField) {
  if (!hasFirebaseConfig) {
    return demoList(collectionName);
  }

  const ref = collection(db, collectionName);
  const snapshot = sortField ? await getDocs(query(ref, orderBy(sortField, 'desc'))) : await getDocs(ref);
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
}

export async function createDocument(collectionName, payload) {
  if (!hasFirebaseConfig) {
    return demoCreate(collectionName, payload);
  }

  const ref = await addDoc(collection(db, collectionName), {
    ...payload,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return { id: ref.id, ...payload };
}

export async function updateDocument(collectionName, id, payload) {
  if (!hasFirebaseConfig) {
    return demoUpdate(collectionName, id, payload);
  }

  await updateDoc(doc(db, collectionName, id), {
    ...payload,
    updatedAt: serverTimestamp(),
  });
  return { id, ...payload };
}

export async function removeDocument(collectionName, id) {
  if (!hasFirebaseConfig) {
    return demoRemove(collectionName, id);
  }

  await deleteDoc(doc(db, collectionName, id));
  return true;
}
