import {getPersonajes} from "../../lib/api";
import Card from "./Card";

export default async function Personajes({ lang }: { lang: string }) {
  const characters = await getPersonajes();

  return (
    <section className="flex flex-wrap justify-center pb-10">
      {characters.map((character: any, index: number) => (
        <div key={`${character.name}-${index}`} className=" pt-3 pb-3 flex basis-[30%] justify-center">
          <Card character={character} lang={lang} />
        </div>
      ))}
    </section>
  );
}