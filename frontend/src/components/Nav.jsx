import "../styles/App.css";
import { useNavigate } from 'react-router';

export default function Nav() {
    const navigate = useNavigate();

    return (
        <nav className="bg-navl text-white text-2xl flex">
            <button className="p-5 h-full hover:underline" onClick={() => navigate(`/`)}>App</button>
            <div className="ml-auto">
                <button
                    className="p-5 h-full hover:bg-emerald-800"
                    onClick={() => navigate(`/login`)}>
                    Log In
                </button>
            </div>
        </nav>
    );
}