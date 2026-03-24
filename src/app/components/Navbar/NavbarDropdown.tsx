"use client";
import { useRef, useState, useEffect, RefObject } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
// import {
//   logOut,
//   isPrivatePage,
// } from "@/lib/serverActions/session/sessionServerActions";
// import { useAuth } from "@/app/AuthContext";
import Toast from "../Toast";

export default function NavbarDropdown({ userId }: {userId : string}) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState(null);

  // const { setIsAuthenticated } = useAuth();

  function toggleDropdown() {
    setIsOpen(!isOpen);
  }

  function handleLogout(){
    console.log("logged out")
  }
  // async function handleLogout() {
  //   const result = await logOut();
  //   if (!result.message && result.success) {
  //     setIsAuthenticated({ loading: false, isConnected: false, userId: null });

  //     if (await isPrivatePage(window.location.pathname)) {
  //       router.push("/signin");
  //     }
  //   }
  //   else{
  //     setError(result.message)
  //     console.error(result.message)
  //     toggleDropdown()
  //   }
  // }

  function closeDropdown() {
    setIsOpen(false);
  }

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (!dropdownRef!.current!.contains(event.target as Node)) {
        closeDropdown();
      }
    }
    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  return (
    <div ref={dropdownRef} className="relative">
      <button onClick={toggleDropdown} className="flex">
        <Image src="/icons/user.svg" alt="" width={24} height={24} />
      </button>
      {isOpen && (
        <ul className="absolute right-0 top-8 w-[250px] border-b border-x border-zinc-300 z-20">
          <li className="bg-slate-900 hover:bg-slate-700 border-b border-slate-300">
            <Link
              href={`/dashboard/cards`}
              onClick={closeDropdown}
              className="block p-4"
            >
              Cards
            </Link>
          </li>
                    <li className="bg-slate-900 hover:bg-slate-700 border-b border-slate-300">
            <Link
              href={`/dashboard/decks`}
              onClick={closeDropdown}
              className="block p-4"
            >
              Decks
            </Link>
          </li>
          <li className="bg-slate-900 hover:bg-slate-700">
            <button onClick={handleLogout} className="w-full p-4 text-left">
              Sign out
            </button>
          </li>
        </ul>
      )}
      {(error && <Toast />)}
    </div>
  );
}
