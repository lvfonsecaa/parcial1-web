import type { Metadata } from "next";
import Image from "next/image";
import { getPersonajeById } from "../../../../lib/api";
import Detalle from "../../../components/Detalle"
import { getDictionary } from "@/app/[lang]/dictionaries";

const BorderColorHouses: Record<string, string> = {
  Gryffindor: "border-[#740001]",
  Slytherin: "border-[#1A472A]",
  Ravenclaw: "border-[#0E1A40]",
  Hufflepuff: "border-[#FFD800]",
  NoHouse: "border-[#D1D5DB]",
};

type Props = {
  params: Promise<{
    lang: string;
    id: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, id } = await params;
  const character = await getPersonajeById(id);

  return {
    title: `${character.name}`,
    description:
      "Consulta información detallada de cada personaje del mundo mágico: casa, actor/actriz, varita, especie, ascendencia y otros datos relevantes.",
  };
}

export default async function CharacterDetailPage({ params }: Props) {
  const { lang, id } = await params;
  const character = await getPersonajeById(id);
  const dict = await getDictionary(lang);


  return (
    <main className="bg-[#e0e0e0] pb-8">
      <Detalle character={character} labels={dict.detail} />
    </main>
  );
}