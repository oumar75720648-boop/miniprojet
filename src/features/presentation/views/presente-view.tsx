"use client";

import { Package2, ClipboardPlus, MessageSquareHeart, FolderOpen, House } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Presentation() {
  const router = useRouter();

  // ✅ Stocke le module choisi dans localStorage
  function SaveModule(module: string) {
    localStorage.setItem("currentModule", module);
  }

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-r from-[#fff] to-[#68c168]">
      <div className="flex flex-col gap-6 bg-[#fff] px-16 py-12 rounded-lg shadow-lg">
        
        <div className="flex gap-3 items-center justify-center">
          <Image src="/photo.png" alt="photo.png" width={70} height={60} />
          <span className="text-2xl font-bold text-black">SygiDop</span>
        </div>

        <div className="flex flex-col items-center justify-center text-center">
          <h1 className="text-4xl font-bold text-black">Connexion à votre module</h1>
        </div>

        <div className="flex flex-col text-center items-center justify-center text-[15px]">
          <h3>Accédez facilement à votre espace personnel afin de gérer</h3>
          <h4>vos affaires</h4>

          <div>
            <div className="grid grid-cols-2 gap-4">
              
              <div
                className="flex items-center gap-2 p-4 shadow hover:bg-green-100 cursor-pointer"
                onClick={() => {
                  SaveModule("Module de Greffe");
                  router.push("/login");
                }}
              >
                <div className="bg-[#196719] p-2 rounded">
                  <FolderOpen className="text-white font-bold" />
                </div>
                <span className="text-[#196719]">Module de Greffe</span>
              </div>

              <div
                className="flex items-center gap-3 p-4 shadow rounded-md hover:bg-amber-100 cursor-pointer"
                onClick={() => {
                  SaveModule("Module Greffe Centrale");
                  router.push("/login");
                }}
              >
                <div className="bg-amber-600 p-3 rounded flex items-center justify-center">
                  <ClipboardPlus className="text-white w-5 h-5" />
                </div>
                <span className="text-[#DF7800] font-medium">Module Greffe Centrale</span>
              </div>

              <div
                className="flex items-center gap-2 p-4 shadow hover:bg-amber-100 cursor-pointer"
                onClick={() => {
                  SaveModule("Module Medical");
                  router.push("/login");
                }}
              >
                <div className="bg-amber-600 p-2 rounded">
                  <FolderOpen className="text-white font-bold" />
                </div>
                <span className="text-[#DF7800]">Module Medical</span>
              </div>

              <div
                className="flex items-center gap-2 p-4 shadow hover:bg-green-100 cursor-pointer"
                onClick={() => {
                  SaveModule("Module de Stock");
                  router.push("/login");
                }}
              >
                <div className="bg-[#196719] p-2 rounded">
                  <Package2 className="text-white font-bold" />
                </div>
                <span className="text-[#196719]">Module de Stock</span>
              </div>

              <div
                className="flex items-center gap-2 p-4 shadow hover:bg-green-100 cursor-pointer"
                onClick={() => {
                  SaveModule("Module social");
                  router.push("/login");
                }}
              >
                <div className="bg-[#196719] p-2 rounded">
                  <MessageSquareHeart className="text-white font-bold" />
                </div>
                <span className="text-[#196719]">Module social</span>
              </div>

              <div
                className="flex items-center gap-2 p-4 shadow hover:bg-amber-100 cursor-pointer"
                onClick={() => {
                  SaveModule("Chef d'etablisement");
                  router.push("/login");
                }}
              >
                <div className="bg-amber-600 p-2 rounded">
                  <House className="text-white font-bold" />
                </div>
                <span className="text-[#DF7800]">Chef d'etablisement</span>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
