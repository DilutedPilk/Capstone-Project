import "../styles/App.css";

export default function Nav() {
    return (
        <nav className="bg-navl text-white text-2xl flex">
            <h1 className="m-5">App</h1>
            <div className="ml-auto">
                <button className="p-5 w-full">Log In</button>
            </div>
        </nav>
    );
}