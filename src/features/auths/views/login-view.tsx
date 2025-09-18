"use client";

import  useLoginForm  from "../hooks/use-aut";
import { Input, PasswordInput } from "@/components/ui/input";
import { ArrowLeft, Mail } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function LoginView() {
  const { action,register,handleSubmit} = useLoginForm();
  const router = useRouter();

  return (
    <form onSubmit={handleSubmit(action)}>
      <div className="flex items-center justify-center h-screen bg-gradient-to-r from-white to-[#68c168]">
        <div className="flex flex-col gap-6 bg-white p-9 rounded-2xl shadow-lg w-[420px]">
          
          {/* Logo */}
          <div className="flex gap-3 items-center justify-center">
            <Image src="/photo.png" alt="photo.png" width={70} height={60} />
            <span className="text-2xl font-semibold text-gray-800">SygiDop</span>
          </div>

          {/* Titre */}
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900">
              Connexion à votre espace
            </h1>
            <h2 className="text-2xl font-bold text-gray-900">personnel</h2>
          </div>

          {/* Email */}
          <div className="relative w-full">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Mail className="w-5 h-5" />
            </span>
            <Input
              type="email"
              placeholder="Adresse email"
              className="pl-10 w-full rounded-lg"
              {...register("email")}
            />
          </div>

          {/* Mot de passe */}
          <div>
            <PasswordInput
              className="w-full rounded-lg"
              placeholder="Mot de passe"
              {...register("password")}
            />
          </div>


          {/* Connexion */}
          <button
            type="submit"
            className="bg-[#DF7800] hover:bg-[#c66800] transition text-white py-3 rounded-lg font-medium shadow-md"
          >
            Connexion
          </button>

          {/* Retour */}
          <button
            type="button"
            onClick={() => router.back()}
            className="flex items-center gap-2 bg-[#196719] hover:bg-[#145014] transition px-4 py-2 rounded-lg text-white font-medium w-fit shadow-sm"
          >
            <ArrowLeft size={18} />
            <span>Retour</span>
          </button>
        </div>
      </div>
    </form>
  );
}
