import chara from "../schemas/Characters.js";
import users from "../schemas/users.js"

export const createChara = async (req, res) => {
    console.log("createChara")
    console.log(req.body)
    try {
        console.log(req.body.owner)
        const user = await users.findById(req.body.owner)
        if (user) {
            let result = await chara.create(req.body);
            res.send(result).status(204);
        } else {
            throw console.error("Owner unavailable or does not exist.")
        }
        
    } catch (e) {
        console.log(e)
        res.send("Bad request").status(400);
    }

}

export const getAllCharas = async (req, res) => {

    let result = await chara.find();

    if (!result) res.send("Not found").status(404);
    else res.send(result).status(200);
}

export const getCharaByID = async (req, res) => {
    console.log(`Showing id: ${req.params.id}`)
    let result = await chara.findById(req.params.id);

    if (!result) res.send("Not found").status(404);
    else res.send(result).status(200);
}

export const patchChara = async (req, res) => {

    let result = await chara.updateOne(req.params.id, {
        $push: { details: req.body }
    });

    if (!result) res.send("Not found").status(404);
    else res.send(result).status(200);
}

export const deleteChara = async (req, res) => {
    console.log(req.params.id)
    let result = await chara.deleteOne({ _id: req.params.id });

    if (!result) res.send("Not found").status(404);
    else res.send(result).status(200);
}

