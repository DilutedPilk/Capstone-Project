import users from "../schemas/users.js";

export const createUsers = async (req, res) => {
    console.log("createUsers")
    console.log(req.body)
    try {
        let result = await users.create(req.body);
        res.send(result).status(204);

    } catch (e) {
        console.log(e)
        res.send("Bad request").status(400);
    }

}

export const getAllUsers = async (req, res) => {

    let result = await users.find();

    if (!result) res.send("Not found").status(404);
    else res.send(result).status(200);
}

export const logInUser = async (req, res) => {

    let result = await users.create(req.body);

    try {
        const user = await users.findOne({ username: `${result.username}` })

        if (!user) {
            throw console.error("User does not exist");
        } else if ( result.password != user.password ){
            throw console.error("Password is incorrect");
        } else {
            res.send(result).status(204);
        }

    } catch (e) {
        console.log(e)
        res.send("Bad request").status(400);
    }

}