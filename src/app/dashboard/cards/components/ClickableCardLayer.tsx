import Image from "next/image";
import Link from "next/link";
export default function ClickableCardLayer({slug}: {slug: string}) {
  return (
    <Link href={`/dashboard/cards/edit/${slug}`} className=" absolute top-0 left-0 bottom-0 right-0 hidden group-hover:flex z-20 bg-black/70 justify-center items-center">
      <span className="text-white text-5xl font-bold block pr-2">Edit</span>{" "}
      <Image
        src="/icons/edit.svg"
        alt="Edit icon"
        width={38}
        height={38}
        className="ml-2"
      />
    </Link>
  );
}
