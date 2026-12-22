import {initializeApp} from 'firebase/app';
import {getAuth, onAuthStateChanged, signInWithPopup, signOut, GoogleAuthProvider} from 'firebase/auth';
import {initializeFirestore, persistentLocalCache, persistentMultipleTabManager, collection, doc, onSnapshot, setDoc, updateDoc, deleteDoc, writeBatch, terminate, clearIndexedDbPersistence} from 'firebase/firestore';
import config from './config.js';

if (config) {
  const app = initializeApp(config), auth = getAuth(app);
  // The local cache keeps the list readable, and queues edits, with no signal.
  const db = initializeFirestore(app, {localCache: persistentLocalCache({tabManager: persistentMultipleTabManager()})});
  window.tripStore = {
    onUser: fn => onAuthStateChanged(auth, fn),
    signIn: () => {const p = new GoogleAuthProvider(); p.setCustomParameters({prompt: 'select_account'}); return signInWithPopup(auth, p)},
    async signOut() {await signOut(auth); await terminate(db); await clearIndexedDbPersistence(db).catch(() => {}); location.reload()},
    // Applied on this device at once; the promise settles only when the server answers.
    write: (path, op, data) => op === 'delete' ? deleteDoc(doc(db, path)) : op === 'set' ? setDoc(doc(db, path), data) : updateDoc(doc(db, path), data),
    watch: (name, fn, fail) => onSnapshot(collection(db, name), {includeMetadataChanges: true},
      s => fn(s.docs.map(d => ({...d.data(), id: d.id})), s.metadata), fail),
    load(list) {
      const b = writeBatch(db);
      for (const name of ['trip', 'groups', 'items']) for (const [id, d] of Object.entries(list[name])) b.set(doc(db, name, id), d);
      return b.commit();
    }
  };
}
