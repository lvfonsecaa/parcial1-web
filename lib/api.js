export default async function getPersonajes () {
    const response = await fetch("https://hp-api.onrender.com/")
    const data = await response.json();
} 