import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User as FirebaseUser } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db, signInWithGoogle, signUpWithEmail, signInWithEmail, signOutUser, onAuthStateChange } from '../config/firebase';

interface UserProfile {
  id: string;
  email: string;
  role: 'fleet-owner' | 'transporter' | 'shipper';
  name: string;
  company?: string;
  phone?: string;
  createdAt: Date;
}

interface AuthContextType {
  user: UserProfile | null;
  firebaseUser: FirebaseUser | null;
  login: (email: string, password: string, role: string) => Promise<void>;
  loginWithGoogle: (role: string) => Promise<void>;
  signup: (email: string, password: string, role: string, name: string, company?: string, phone?: string) => Promise<void>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Listen for Firebase auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChange(async (firebaseUser) => {
      setFirebaseUser(firebaseUser);
      
      if (firebaseUser) {
        // Get user profile from Firestore
        try {
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
                  if (userDoc.exists()) {
          const userData = userDoc.data();
          setUser({
            ...userData,
            createdAt: userData.createdAt?.toDate?.() || new Date()
          } as UserProfile);
        }
        } catch (error) {
          console.error('Error fetching user profile:', error);
        }
      } else {
        setUser(null);
      }
      
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const createUserProfile = async (
    firebaseUser: FirebaseUser,
    role: string,
    name: string,
    company?: string,
    phone?: string
  ): Promise<UserProfile> => {
    const userProfile: UserProfile = {
      id: firebaseUser.uid,
      email: firebaseUser.email!,
      role: role as UserProfile['role'],
      name,
      company,
      phone,
      createdAt: new Date()
    };

    // Save user profile to Firestore
    await setDoc(doc(db, 'users', firebaseUser.uid), {
      ...userProfile,
      createdAt: new Date()
    });

    return userProfile;
  };

  const signup = async (
    email: string,
    password: string,
    role: string,
    name: string,
    company?: string,
    phone?: string
  ) => {
    try {
      const firebaseUser = await signUpWithEmail(email, password);
      const userProfile = await createUserProfile(firebaseUser, role, name, company, phone);
      setUser(userProfile);
    } catch (error) {
      console.error('Error during signup:', error);
      throw error;
    }
  };

  const login = async (email: string, password: string, role: string) => {
    try {
      await signInWithEmail(email, password);
      // User profile will be loaded by the auth state listener
    } catch (error) {
      console.error('Error during login:', error);
      throw error;
    }
  };

  const loginWithGoogle = async (role: string) => {
    try {
      const firebaseUser = await signInWithGoogle();
      
      // Check if user profile exists
      const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
      
      if (!userDoc.exists()) {
        // Create new user profile for Google sign-in
        const userProfile = await createUserProfile(
          firebaseUser,
          role,
          firebaseUser.displayName || firebaseUser.email!.split('@')[0]
        );
        setUser(userProfile);
      }
      // If user profile exists, it will be loaded by the auth state listener
    } catch (error) {
      console.error('Error during Google login:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOutUser();
      setUser(null);
    } catch (error) {
      console.error('Error during logout:', error);
      throw error;
    }
  };

  const value = {
    user,
    firebaseUser,
    login,
    loginWithGoogle,
    signup,
    logout,
    isAuthenticated: !!user,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};