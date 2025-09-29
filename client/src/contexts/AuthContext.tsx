import { createContext, useContext, useEffect, useState } from "react";
import { User } from "@shared/schema";
import { auth, onAuthChange, db, createDocument, getDocument, FirebaseUser } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";

interface AuthContextType {
  user: User | null;
  firebaseUser: FirebaseUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string, role: "renter" | "host") => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthChange(auth, async (firebaseUser) => {
      setFirebaseUser(firebaseUser);
      
      if (firebaseUser) {
        // Get user profile from Firestore
        const userDoc = await getDoc(doc(db, "users", firebaseUser.uid));
        if (userDoc.exists()) {
          setUser({ id: firebaseUser.uid, ...userDoc.data() } as User);
        }
      } else {
        setUser(null);
      }
      
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const login = async (email: string, password: string) => {
    const { signInWithEmail } = await import("@/lib/firebase");
    await signInWithEmail(auth, email, password);
  };

  const register = async (email: string, password: string, name: string, role: "renter" | "host") => {
    const { createUserWithEmail } = await import("@/lib/firebase");
    const userCredential = await createUserWithEmail(auth, email, password);
    
    // Create user profile in Firestore
    await createDocument("users", {
      email,
      name,
      role,
    }, userCredential.user.uid);
  };

  const logout = async () => {
    const { signOutUser } = await import("@/lib/firebase");
    await signOutUser(auth);
  };

  return (
    <AuthContext.Provider value={{ user, firebaseUser, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}