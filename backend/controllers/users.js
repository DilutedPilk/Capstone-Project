import Users from "../schemas/Users";

export const createUsers = async (req, res) => {

  let result = await users.create(req.body);

  res.send(result).status(204);
}

export const getUsers = async (req, res) => {
    
  let result = await users.find();

  if (!result) res.send("Not found").status(404);
  else res.send(result).status(200);
}