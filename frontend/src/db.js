async function getUsers(query){
    try {
        const request = await fetch(`http://localhost:3000/api/users/${query}`)
        const result = await request.json();
        return result
    } catch (error) {
        console.log(error)
    }
}

async function getCharacters(query){
    try {
        const request = await fetch(`http://localhost:3000/api/characters/${query}`)
        const result = await request.json();
        return result
    } catch (error) {
        console.log(error)
    }
}
