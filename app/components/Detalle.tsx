import Image from "next/image";

const BorderColorHouses: Record<string, string> = {
  Gryffindor: "border-[#740001]",
  Slytherin: "border-[#1A472A]",
  Ravenclaw: "border-[#0E1A40]",
  Hufflepuff: "border-[#FFD800]",
  NoHouse: "border-[#D1D5DB]",
};

type Character = {
  name: string;
  house?: string;
  gender?: string;
  image?: string;
  wand?: {
    core?: string;
    wood?: string;
    length?: number;
  };
};

type Labels = {
  house: string;
  gender: string;
  core: string;
  wood: string;
  length: string;
  noHouse: string;
  notAvailable: string;
};

export default function CharacterDetail({
  character,
  labels,
}: {
  character: Character;
  labels: Labels;
}) {
  const house = character.house || "NoHouse";
  const borderColor = BorderColorHouses[house] || BorderColorHouses.NoHouse;

  return (
    <section className="text-center">
      <h1 className="mb-8 text-5xl font-bold text-[#FDB608]">
        {character.name}
      </h1>

      <div
        className={`mx-auto flex w-[760px] overflow-hidden rounded-2xl border-4 ${borderColor}`}
      >
        <div className="flex w-1/2 flex-col justify-center px-10 text-left text-3xl">
          <p className="mb-4">
            <span className="font-bold">{labels.house}:</span>{" "}
            {character.house || labels.noHouse}
          </p>

          <p className="mb-4">
            <span className="font-bold">{labels.gender}:</span>{" "}
            {character.gender || labels.notAvailable}
          </p>

          <p className="mb-4">
            <span className="font-bold">{labels.core}:</span>{" "}
            {character.wand?.core || labels.notAvailable}
          </p>

          <p className="mb-4">
            <span className="font-bold">{labels.wood}:</span>{" "}
            {character.wand?.wood || labels.notAvailable}
          </p>

          <p className="mb-4">
            <span className="font-bold">{labels.length}:</span>{" "}
            {character.wand?.length
              ? `${character.wand.length} cm`
              : labels.notAvailable}
          </p>
        </div>

        <div className="relative h-[520px] w-1/2">
          <Image
            src={character.image || "/placeholder.png"}
            alt={character.name}
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}