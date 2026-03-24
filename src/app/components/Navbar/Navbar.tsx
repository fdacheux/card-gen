import Link from "next/link";
import Image from "next/image";
import NavbarDropdown from "./NavbarDropdown";

export default function Navbar() {
  const fakeId = "64a7f3f5f1c2b4e8d6a7c9b0";
  const isAuthenticated = {"loading": false, "isConnected": true, "userId": fakeId }
  return (
    <nav className="flex bg-slate-900 text-white min-w-full min-h-10 h-10 items-center">
      <div className="flex items-center justify-between lg:max-w-380 w-full">
        <Link href="/" className="ml-9 font-semibold">
          Cards Forge
        </Link>
        {isAuthenticated.loading && (
          <div className="">
            <Image src="/icons/loader.svg" width={24} height={24} alt="" />
          </div>
        )}
        {isAuthenticated.isConnected && (
          <>
            <Link href="/dashboard/create" className="mx-2 text-zinc-900">
              Add an article
            </Link>
            <NavbarDropdown userId={isAuthenticated.userId} />
          </>
        )}
        {(!isAuthenticated.isConnected && !isAuthenticated.loading) && (
          <>
            <Link href="/signin" className="mx-2 text-zinc-900">
              Sign in
            </Link>
            <Link href="/signup" className="mx-2 text-zinc-900">
              Sign up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
