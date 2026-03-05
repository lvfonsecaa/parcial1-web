import Link from 'next/link'
import { getDictionary } from './dictionaries'
import Personajes from "../components/Personajes"


async function getPersonajes () {
    const response = await fetch("https://hp-api.onrender.com/api/characters")
    const data = await response.json();
    return data
} 

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const dict = await getDictionary(lang)
  const personajes = await getPersonajes()
  console.log(personajes.id)

  return (
    <div>
      <h2>
        Personajes de Harry Potter
      </h2>

      <p>
        Explora el universo mágico de Harry Potter: un listado completo de personajes con su casa, especie y datos principales.
      </p>

      <div>
        <h3>{personajes.id}</h3>
        <p>{personajes.house}</p>
      </div>

      <Personajes></Personajes>

    </div>
  )
}