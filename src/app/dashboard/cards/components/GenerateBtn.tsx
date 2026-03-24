"use client";

export default function GenerateBtn({ handleClick }: { handleClick: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void }) {

  return (
    <button
      onClick={handleClick}
      className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded max-h-10 self-end cursor-pointer"
    >
      Generate
    </button>
  );
}
