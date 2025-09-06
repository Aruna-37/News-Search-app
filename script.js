const API_key = "9308d41e4ab8460499ac0a8df981b874"
const url = "https://newsapi.org/v2/everything?q="

async function fetchData(query) {
    const res = await fetch(`${url}${query}&apikey=${API_key}`)
    const data = await res.json()
    console.log(data)
}

fetchData("ipl2025")


