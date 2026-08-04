import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    
    email: {
        type: String,
        required: true,
        unique: true
    },
    username:{
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    characters: [
        {
            id: String,
            required: false
        }
    ] 

})

export default mongoose.model("Users", userSchema);