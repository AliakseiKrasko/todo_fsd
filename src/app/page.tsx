import Image from "next/image";
import {Button} from "@shared/ui/Button/Button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h1 className="bg-blue-400">Tailwind run</h1>
        <Link
            href="/auth"
            className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
        >
            Войти
        </Link>
    </div>
  );
}
