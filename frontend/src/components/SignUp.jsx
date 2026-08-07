export default function SignUp() {
    return (
        <div>
            <p className="text-center">Sign Up</p>
            <div className="flex flex-col justify-center">
                <input className="bg-white border-2 border-black m-3" type="text" />
                <input className="bg-white border-2 border-black m-3" type="text" />
                <input className="bg-white border-2 border-black m-3" type="text" />
                <button className="p-5 m-5 rounded-xl bg-red-400 w-30 h-15 self-end">Sign Up</button>
            </div>
        </div>
    )
}