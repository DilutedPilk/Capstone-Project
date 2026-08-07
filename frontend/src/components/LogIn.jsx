export default function LogIn() {
    return (
        <div>
            <p className="text-center">Log In</p>
            <div className="flex flex-col justify-center">
                <input className="bg-white border-2 border-black m-3 rounded-sm" type="text" />
                <input className="bg-white border-2 border-black m-3 rounded-sm" type="text" />
                <button className="p-5 m-5 rounded-xl bg-red-400 w-30 h-15 self-end">Log In</button>
            </div>
        </div>
    )
}