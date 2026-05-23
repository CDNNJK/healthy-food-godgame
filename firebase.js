// Optional Firebase connection.
// The application is fully functional without Firebase. If the CDN or the internet is unavailable,
// the game quietly switches to the local demo mode.

const firebaseConfig = {
  apiKey: "AIzaSyAY3hMJxFpmfP5-tTpUvX4dETSWXZDrK4g",
  authDomain: "healthy-food-game-de96e.firebaseapp.com",
  projectId: "healthy-food-game-de96e",
  storageBucket: "healthy-food-game-de96e.firebasestorage.app",
  messagingSenderId: "597562400042",
  appId: "1:597562400042:web:6f864551740f0f629c5253",
  measurementId: "G-BB91VF8C6F"
};

async function initFirebase() {
  try {
    const appModule = await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js");
    const firestoreModule = await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
    const authModule = await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js");

    const app = appModule.initializeApp(firebaseConfig);
    const db = firestoreModule.getFirestore(app);
    const auth = authModule.getAuth(app);

    window.firebaseApp = {
      db,
      auth,
      collection: firestoreModule.collection,
      addDoc: firestoreModule.addDoc,
      getDocs: firestoreModule.getDocs,
      query: firestoreModule.query,
      where: firestoreModule.where,
      signInWithEmailAndPassword: authModule.signInWithEmailAndPassword,
      createUserWithEmailAndPassword: authModule.createUserWithEmailAndPassword,
      signOut: authModule.signOut,
      onAuthStateChanged: authModule.onAuthStateChanged
    };

    window.firebaseStatus = 'connected';
    console.info('Firebase подключён. Локальный режим также доступен.');
  } catch (error) {
    window.firebaseApp = null;
    window.firebaseStatus = 'offline';
    console.info('Firebase недоступен. Приложение работает в автономном демо-режиме.', error);
  }
}

initFirebase();
