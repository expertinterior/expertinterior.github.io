importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'AIzaSyAjBEkGBQZDTJaiHpNGEBw18oONSop1x1I',
  authDomain: 'expert-interior.firebaseapp.com',
  projectId: 'expert-interior',
  storageBucket: 'expert-interior.firebasestorage.app',
  messagingSenderId: '650251243728',
  appId: '1:650251243728:web:3985d06010615f08344ed5'
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || 'New notification';
  const options = {
    body: payload.notification?.body || '',
    icon: '/icon.png'
  };
  self.registration.showNotification(title, options);
});
