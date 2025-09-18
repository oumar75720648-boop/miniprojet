"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { loginDto, loginSchema } from "../validate/validate-ent";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

// Liste de tes modules (paramètres centralisés ici)
export const MODULES = [
  "Module de Greffe",
  "Module Greffe Centrale",
  "Module Médical",
  "Module de Stock",
  "Module Social",
  "Chef d'établissement",
];

export default function useLoginForm() {
  const [success, setSuccess] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const modul = localStorage.getItem("currentModule") || null;

  const form = useForm<loginDto>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      module: "",
    },
  });

  const router = useRouter();

  // Action appelée quand on valide le formulaire
  const action = async () => {
    const data = form.getValues();
    const { email, password, module} = data ;
    // nou
    const value = {
      ...data,
      module:modul
    }
    console.log(value);
    

    // // ✅ Sauvegarde en localStorage
    localStorage.setItem(
      "currentUser",
      JSON.stringify({
        email: value.email,
        password: value.password,
        module: value.module ,
      })
    );

     setSuccess(true);
     setError(null);

    
    router.push("/tableau");
  };

  return {
    ...form,
    action,
    error,
    success,
    modules: MODULES, // <-- exporte la liste des modules ici
  };
}
