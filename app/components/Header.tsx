"use client";
import Image from "next/image"
import Link from "next/link";
import { useParams } from "next/navigation";

export default function Header({
}: {
}) {
  const params = useParams();
  const lang = params.lang;
  return (
    <header className="bg-[#FDB608] text-center py-6">
      
      <div className="flex justify-center">
        <Image
          src="https://www.clipartmax.com/png/full/71-713336_harry-potter-logo-harry-potter-logo-png.png"
          alt="Harry Potter logo"
          width={300}
          height={120}
        />
      </div>

      <nav className="mt-3 space-x-3 ">
        <Link
          href="/en"
          className={lang === "en" ? "text-white font-bold" : "text-white"}
        >
          EN
        </Link>

        <Link
          href="/es"
          className={lang === "es" ? "text-white font-bold" : "text-white"}
        >
          ES
        </Link>
      </nav>

    </header>
    
);
}