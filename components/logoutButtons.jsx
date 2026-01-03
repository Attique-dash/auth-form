"use client";
 import { signOut } from "next-auth/react";

 export default function LogoutButton() {
    
    const logout = async () => {
       await signOut({callbackUrl: "/login"})
       alert("Logout Successfully")
    }

    return (
        <button
        className="mt-5 px-4 py-2 bg-red-600 text-white rounded"
        onClick={logout}>Logout</button>
    )
 }