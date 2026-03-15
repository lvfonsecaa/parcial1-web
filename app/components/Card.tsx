import Image from "next/image";
import Link from "next/link";

const BgColorHouses: Record<string, string> = {
  Gryffindor: "bg-[#740001]",
  Slytherin: "bg-[#1A472A]",
  Ravenclaw: "bg-[#0E1A40]",
  Hufflepuff: "bg-[#FFD800]",
  NoHouse: "bg-[#D1D5DB]",
};

type Character = {
  name: string;
  image: string;
  house: string;
  id: string;
};

export default function Card({character, lang}: {character:Character, lang:String}) {
  const house = character.house;
  const bgColor = BgColorHouses[house];

  return (
  <Link href={`/${lang}/character/${character.id}`}>
    <article className={`rounded-lg border overflow-hidden w-[280px]`}>
        <div className={`${bgColor} text-white text-center font-bold py-3`}>
          {character.name}
        </div>

        <div className="relative w-full h-[340px]">
          <Image
            src={character.image}
            alt={character.name}
            fill
            className="object-cover"
          />
        </div>
      </article>
    </Link>
    );
}