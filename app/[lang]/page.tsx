import { getDictionary } from './dictionaries'
import Personajes from "../components/Personajes"
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Listado de personajes - HarryPotterApp",
  description:
    "Explora el universo mágico de Harry Potter: un listado completo de personajes con su casa, especie y datos principales.",
};

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const dict = await getDictionary(lang)

  return (
      <main className="bg-[#e0e0e0]">
      <section className="px-6 pt-8 pb-4 text-center">
        <h1 className="mb-6 text-4xl font-bold text-[#FDB608]">
          {dict.home.title}
        </h1>

        <p className="mx-auto max-w-4xl text-base text-black">
          {dict.home.description}
        </p>
      </section>
      <Personajes lang={lang}/>
    </main>
  )
}