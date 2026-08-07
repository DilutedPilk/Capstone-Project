import { useState } from "react"
import { loginUsers } from "../db";

//fake login page, not using authorization for current version. Might add at some point.

export default function LogIn() {
        const [username, setUser] = useState();
        const [password, setPass] = useState();

        const handleSubmit = (e)=>{
        e.preventDefault();
        try {
            console.log({username, password})
            loginUsers({username, password})
        } catch(e){
            console.log(e)
        }

    }

    return (
        <div>
            <p className="text-center m-3 text-lg font-bold">Log In</p>
            <form className="flex flex-col justify-center" onSubmit={handleSubmit}>
                <div>
                    <label className="ml-3">Username</label>
                    <br />
                    <input 
                        className="bg-white border-2 border-black m-3 rounded-sm" 
                        type="text" 
                        name="user"
                        onChange={(e)=> setUser(e.target.value)}
                    />
                </div>
                <div>
                    <label className="ml-3">Password</label>
                    <br />
                    <input 
                        className="bg-white border-2 border-black m-3 rounded-sm" 
                        type="text" 
                        name="pass"
                        maxLength="10"
                        onChange={(e)=> setPass(e.target.value)}
                    />
                </div>
                <button className="p-5 m-5 rounded-xl bg-red-400 w-30 h-15 self-end" type="submit">Log In</button>
            </form>
        </div>
    )
}