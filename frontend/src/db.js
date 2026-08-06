export async function getUsers(query){
    try {
        const request = await fetch(`http://localhost:3000/api/users/${query}`)
        const result = await request.json();
        return result
    } catch (error) {
        console.log(error)
    }
}

export async function getCharacters(query){
    try {
        const request = await fetch(`http://localhost:3000/api/characters/${query}`)
        const result = await request.json();
        return result
    } catch (error) {
        console.log(error)
    }
}

export async function createUsers(query) {
    try {

        // send this data as a POST request
        const request = await fetch(`${BASE_URL}/api/users`, {
            method: 'POST',
            body: JSON.stringify(query),
            headers: {
                'Content-Type': 'application/json'
            }
        })

        const result = await response.json();
        return result;

    } catch (e) {
        console.log(e);
    }
}

export async function createCharacter(query) {
    try {

        // send this data as a POST request
        const request = await fetch(`${BASE_URL}/api/character`, {
            method: 'POST',
            body: JSON.stringify(query),
            headers: {
                'Content-Type': 'application/json'
            }
        })

        const result = await response.json();
        return result;

    } catch (e) {
        console.log(e);
    }
}

export async function deleteCharacter(id) {

    try {

        // delete the Character we clicked on using its id
        const request = await fetch(`${BASE_URL}/api/character/${id}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        return result;

    } catch (e) {
        console.log(e);
    }

}

export async function patchCharacter(query, id) {

    const todo = todos.find((query) => query._id == id);

    try {
        const request = await fetch(`${BASE_URL}/api/character/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(query),
            headers: {
                'Content-Type': 'application/json'
            }
        })

        const result = await response.json();

        return result;

    } catch (e) {   
        console.log(e);
    }
}