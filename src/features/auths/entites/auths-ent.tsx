"use client";

import { useState } from "react";
import  useLoginForm  from "../hooks/use-aut" ;


export default function LoginView() {
  const {
    action,
    register,
    handleSubmit,
  } = useLoginForm();

  return (
    <form onSubmit={handleSubmit(action)}>
    
    </form>
  );
}