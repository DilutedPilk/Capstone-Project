export default function LogIn() {
    return (
        <div>
            <p className="text-center m-3 text-lg font-bold">Log In</p>
            <form className="flex flex-col justify-center">
                <div>
                    <label className="ml-3">Username</label>
                    <br />
                    <input 
                        className="bg-white border-2 border-black m-3 rounded-sm" 
                        type="text"
                        name="username"
                    />
                </div>
                <div>
                    <label className="ml-3">Password</label>
                    <br />
                    <input 
                        className="bg-white border-2 border-black m-3 rounded-sm" 
                        type="text"
                        name="password"
                    />
                </div>
                <button className="p-5 m-5 rounded-xl bg-red-400 w-30 h-15 self-end">Log In</button>
            </form>
        </div>
    )
}