"use client";

import User from "@/interfaces/user";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  increment,
  query,
  Timestamp,
  updateDoc,
} from "firebase/firestore";
import getFirebaseConfig from "@/utils/firebase/getFirebaseConfig";
import { log } from "@/utils/log";

type UsersContextType = {
  users: User[];
  loading: boolean;
  update: () => Promise<void>;
  addUser: (userName: string) => Promise<void>;
  getUserById: (id: string) => User | undefined;
  removeUser: (id: string) => void;
  addPoints: (playerId: string, points: number) => Promise<void>;
};

const UsersContext = createContext<UsersContextType | null>(null);

export function UsersProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const update = async () => {
    const db = getFirebaseConfig();
    if (!db) {
      setLoading(false);
      return;
    }
    try {
      const q = query(collection(db, "users"));
      const querySnapshot = await getDocs(q);

      const usersList: User[] = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        name: doc.data().name,
        points: doc.data().points,
        creationDate: doc.data().creationDate,
      }));

      setUsers(usersList);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  function getUserById(id: string): User | undefined {
    return users.find((user) => user.id === id);
  }

  const addUser = async (userName: string) => {
    const db = getFirebaseConfig();
    if (!db) return;
    try {
      await addDoc(collection(db, "users"), {
        name: userName,
        creationDate: Timestamp.fromDate(new Date()),
        points: 0,
      });
      await update();
      await log("users", "create", userName);
    } catch (error) {
      console.error("Error :", error);
    }
  };

  const removeUser = async (id: string) => {
    const db = getFirebaseConfig();
    if (!db) return;
    await deleteDoc(doc(db, "users", id));
    await log("users", "delete", id);
    await update();
  };

  const addPoints = async (playerId: string, points: number) => {
    const db = getFirebaseConfig();
    if (!db) return;
    try {
      await updateDoc(doc(db, "users", playerId), {
        points: increment(points),
      });
      await log("users", "update", `${playerId}: +${points}pts`);
      setUsers((prev) =>
        prev.map((u) =>
          u.id === playerId ? { ...u, points: u.points + points } : u,
        ),
      );
    } catch (error) {
      console.error("Error updating points:", error);
    }
  };

  useEffect(() => {
    (async () => {
      await update();
    })();
  }, []);

  return (
    <UsersContext.Provider
      value={{
        users,
        loading,
        update,
        addUser,
        getUserById,
        removeUser,
        addPoints,
      }}
    >
      {children}
    </UsersContext.Provider>
  );
}

export function useUsers() {
  const context = useContext(UsersContext);

  if (!context) {
    throw new Error("useUsers must be used inside UsersProvider");
  }

  return context;
}
