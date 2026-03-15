export async function getPersonajes () {
    const response = await fetch("https://hp-api.onrender.com/api/characters")
    const data = await response.json();
    return data.slice(0, 12);
} 

export async function getPersonajeById(id) {
  const response = await fetch(`https://hp-api.onrender.com/api/character/${id}`);
  if (!response.ok) {
    throw new Error("Error obteniendo personaje");
  }
  const data = await response.json();
  return data[0];
}