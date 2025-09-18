"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface UserSession {
  email: string
  password :string 
  module: string;
}

export default function Tableau() {
  const router = useRouter();
  const [user, setUser] = useState<UserSession | null>(null);

  useEffect(() => {
    // récupère la session sauvegardée
    const currentUser = localStorage.getItem("currentUser");
     console.log(currentUser)
    if (!currentUser) {
      router.push("/login"); // pas connecté → retour login
    } else {
      try {
        const parsedUser: UserSession = JSON.parse(currentUser);
        setUser(parsedUser);
      } catch {
        localStorage.removeItem("currentUser"); // sécurité
        router.push("/login");
      }
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("currentUser"); // supprime la session
    router.push("/login"); // retour login
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-[#517e57] px-6 py-10">
      {user ? (
        <>
          <h1 className="text-2xl font-bold mb-4 text-white">
            Bienvenue, <span className="text-yellow-300">{user.email}</span>
          </h1>

          <p className="text-white mb-2">
            Vous êtes connecté à votre espace personnel.
          </p>

          {/* Module choisi */}
          <p className="text-white mb-6">
            Module choisi :{" "}
            <span className="text-yellow-300 font-semibold">
              {user.module}
            </span>
          </p>

          {/* Déconnexion */}
          <button
            onClick={handleLogout}
            className="bg-[#196719] hover:bg-[#145014] transition text-white px-6 py-3 rounded-lg shadow-md"
          >
            Déconnexion
          </button>
        </>
      ) : (
        <p className="text-white">Chargement...</p>
      )}
    </div>
  );
}
