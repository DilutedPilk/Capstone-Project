export async function getUsers(query){
    try {
        const request = await fetch(`http://localhost:3000/api/users/${query}`)
        const result = await request.json();
        return result
    } catch (error) {
        console.log(error)
    }
}

export async function getCharacters(){
    try {
        const request = await fetch(`http://localhost:3000/api/characters/`)
        const result = await request.json();
        return result
    } catch (error) {
        console.log(error)
    }
}

export async function getCharactersByID(query){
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
        const request = await fetch(`http://localhost:3000/api/users/signup`, {
            method: 'POST',
            body: JSON.stringify(query),
            headers: {
                'Content-Type': 'application/json'
            }
        })
        console.log(request)

        const result = await request.json();
        return result;

    } catch (e) {
        console.log(e);
    }
}

export async function loginUsers(query) {
    try {
        // send this data as a POST request
        const request = await fetch(`http://localhost:3000/api/users/login`, {
            method: 'POST',
            body: JSON.stringify(query),
            headers: {
                'Content-Type': 'application/json'
            }
        })
        console.log(request)

        const result = await request.json();
        return result;

    } catch (e) {
        console.log(e);
    }
}

export async function createCharacter(query) {
    try {

        // send this data as a POST request
        const request = await fetch(`http://localhost:3000/api/characters/`, {
            method: 'POST',
            body: JSON.stringify(query),
            headers: {
                'Content-Type': 'application/json'
            }
        })

        const result = await request.json();
        return result;

    } catch (e) {
        console.log(e);
    }
}

export async function deleteCharacter(id) {

    try {

        // delete the Character we clicked on using its id
        const request = await fetch(`http://localhost:3000/api/characters/${id}`, {
            method: 'DELETE'
        });

        const result = await request.json();

        return result;

    } catch (e) {
        console.log(e);
    }

}

export async function patchCharacter(query, id) {

    const todo = todos.find((query) => query._id == id);

    try {
        const request = await fetch(`http://localhost:3000/api/characters/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(query),
            headers: {
                'Content-Type': 'application/json'
            }
        })

        const result = await request.json();

        return result;

    } catch (e) {   
        console.log(e);
    }
}