import Link from "next/link";


export default function Home() {
  return (
     <div className="flex-col">
      <h1 className="w-full text-xl text-center py-15">Cards Forge</h1>
      <div className="flex-col px-10">
        <div>Welcome to Cards Forge ! Free your imagination right now !</div>
        <div>New here ? <Link href="">Subscribe</Link>. Else <Link href="">Login</Link></div>
     </div>
     </div>
  );
}
