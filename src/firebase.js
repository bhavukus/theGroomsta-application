// Import Firebase modules
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
} from 'firebase/auth';
import { getFirestore, doc, setDoc, getDoc } from 'firebase/firestore';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';

// Your Firebase configuration - REPLACE WITH YOUR ACTUAL CONFIG
const firebaseConfig = {
  apiKey: 'AIzaSyCQ5g6iXzDufl1lOZ9qO98abhZicIFcuck',
  authDomain: 'thegroomsta.firebaseapp.com',
  projectId: 'thegroomsta',
  storageBucket: 'thegroomsta.firebasestorage.app',
  messagingSenderId: '642024908022',
  appId: '1:642024908022:web:356bd6799b3fb7d22738d7',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Auth helper functions
export const sendPhoneOTP = async (phoneNumber) => {
  try {
    // Format phone number for Firebase (+91XXXXXXXXXX)
    const formattedPhone = `+91${phoneNumber.replace(/\D/g, '')}`;

    // Create reCAPTCHA verifier
    window.recaptchaVerifier = new RecaptchaVerifier(
      auth,
      'recaptcha-container',
      {
        size: 'invisible',
        callback: (response) => {
          console.log('reCAPTCHA solved');
        },
      }
    );

    const confirmationResult = await signInWithPhoneNumber(
      auth,
      formattedPhone,
      window.recaptchaVerifier
    );
    window.confirmationResult = confirmationResult;

    return { success: true, message: 'OTP sent successfully!' };
  } catch (error) {
    console.error('Error sending OTP:', error);
    return { 
      success: false, 
      message: error.message,
      errorCode: error.code 
    };
  }
};

export const verifyPhoneOTP = async (otp) => {
  try {
    const result = await window.confirmationResult.confirm(otp);
    const user = result.user;
    return { success: true, user };
  } catch (error) {
    console.error('Error verifying OTP:', error);
    return { success: false, message: 'Invalid OTP' };
  }
};

export const sendEmailOTP = async (email, password = null) => {
  try {
    let userCredential;

    if (password) {
      // Sign in existing user
      userCredential = await signInWithEmailAndPassword(auth, email, password);
    } else {
      // Create new user with temporary password
      const tempPassword = Math.random().toString(36).slice(-8);
      userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        tempPassword
      );

      // Send email verification
      await sendEmailVerification(userCredential.user);
    }

    return {
      success: true,
      user: userCredential.user,
      message: 'Email verification sent!',
    };
  } catch (error) {
    console.error('Error with email auth:', error);
    return { success: false, message: error.message };
  }
};

// Firestore helper functions
export const saveUserProfile = async (userId, profileData) => {
  try {
    await setDoc(doc(db, 'users', userId), {
      ...profileData,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return { success: true };
  } catch (error) {
    console.error('Error saving profile:', error);
    return { success: false, message: error.message };
  }
};

export const getUserProfile = async (userId) => {
  try {
    const docSnap = await getDoc(doc(db, 'users', userId));
    if (docSnap.exists()) {
      return { success: true, data: docSnap.data() };
    } else {
      return { success: false, message: 'User not found' };
    }
  } catch (error) {
    console.error('Error getting profile:', error);
    return { success: false, message: error.message };
  }
};

// Storage helper function
export const uploadProfilePhoto = async (userId, file) => {
  try {
    const photoRef = ref(storage, `profile-photos/${userId}`);
    await uploadBytes(photoRef, file);
    const downloadURL = await getDownloadURL(photoRef);
    return { success: true, url: downloadURL };
  } catch (error) {
    console.error('Error uploading photo:', error);
    return { success: false, message: error.message };
  }
};

export default app;
