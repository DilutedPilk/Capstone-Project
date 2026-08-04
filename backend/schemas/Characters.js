import mongoose from "mongoose";

const charaSchema = new mongoose.Schema({
    
    owner: {
        type: String,
        required: true
    },
    details: {
        name: {
            type: String,
            required: true
        },
        image:{
            type: String
        },
        gender: {
            type: String
        },
        age: {
            type: String
        },
        desc: {
            type: String
        }
    },

})

export default mongoose.model("Characters", charaSchema);