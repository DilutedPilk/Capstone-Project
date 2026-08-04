import Users from "../schemas/Users";

export const createUsers = async (req, res) => {

    const { username, email, password } = req.body;
    
    try {
        const newUser = await Users.create({ username, email, password })
        res.status(201).json({
            id: newUser._id,
            username: newUser.username,
            email: newUser.email,
            password: newUser.password
        })

    } catch (e){
        console.log(`Something went wrong: ${e}`)
    }
}

export const getAllUsers = async (req, res) => {

  let result = await users.find();

  if (!result) res.send("Not found").status(404);
  else res.send(result).status(200);
}

export const getOneUser = async (req, res) => {

  let result = await users.find();

  if (!result) res.send("Not found").status(404);
  else res.send(result).status(200);
}