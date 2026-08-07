import { useState } from "react"
import { createCharacter } from "../db";
import { useNavigate } from "react-router"

export default function CreateCharacterForm() {
        const [owner, setOwner] = useState();
        const [details, setDetails] = useState();
        const [name, setName] = useState();
        const [gender, setGender] = useState();
        const [age, setAge] = useState();
        const [desc, setDesc] = useState();
        const [image, setImg] = useState();
        const navigate = useNavigate();

        

        const handleSubmit = (e)=>{
        try {
            console.log({owner})
            setDetails({name, gender, age, desc, image})
            console.log({details})
            createCharacter({owner, details})
            navigate("/")
        } catch(e){
            console.log(e)
        }

    }

    return (
        <div>
            <form className="flex flex-col justify-center" onSubmit={handleSubmit}>
                <div>
                    <label className="ml-3">Owner ID</label>
                    <br />
                    <input 
                        className="bg-white border-2 border-black m-3 rounded-sm" 
                        type="text" 
                        name="owner"
                        onChange={(e)=> setOwner(e.target.value)}
                    />
                </div>
                <div>
                    <label className="ml-3">Image Link</label>
                    <br />
                    <input 
                        className="bg-white border-2 border-black m-3 rounded-sm" 
                        type="text" 
                        name="image"
                        onChange={(e)=> setImg(e.target.value)}
                    />
                </div>
                <div>
                    <label className="ml-3">Name</label>
                    <br />
                    <input 
                        className="bg-white border-2 border-black m-3 rounded-sm" 
                        type="text" 
                        name="name"
                        onChange={(e)=> setName(e.target.value)}
                    />
                </div>
                <div>
                    <label className="ml-3">Gender</label>
                    <br />
                    <input 
                        className="bg-white border-2 border-black m-3 rounded-sm" 
                        type="text" 
                        name="gender"
                        onChange={(e)=> setGender(e.target.value)}
                    />
                </div>
                <div>
                    <label className="ml-3">Age</label>
                    <br />
                    <input 
                        className="bg-white border-2 border-black m-3 rounded-sm" 
                        type="text" 
                        name="Age"
                        onChange={(e)=> setAge(e.target.value)}
                    />
                </div>
                <div>
                    <label className="ml-3">Short Description</label>
                    <br />
                    <input 
                        className="bg-white border-2 border-black m-3 rounded-sm" 
                        type="text" 
                        name="Age"
                        onChange={(e)=> setDesc(e.target.value)}
                    />
                </div>
                <button className="p-5 m-5 rounded-xl bg-red-400 w-30 h-15 hover:bg-red-200" type="submit">Submit</button>
            </form>
        </div>
    )
}