import mongoose from "mongoose";

const charaSchema = new mongoose.Schema({
    
    name: {
        type: String,
        required: true
    },
    owner: {
        type: String,
        required: true
    },
    desc: {
        type: String,
    }

})

export default mongoose.model("Characters", charaSchema);