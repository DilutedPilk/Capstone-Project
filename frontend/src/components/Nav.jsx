import "../styles/App.css";
import { useNavigate } from 'react-router';

export default function Nav() {
    const navigate = useNavigate();

    return (
        <nav className="bg-navl text-white text-2xl flex">
            <h1 className="m-5">App</h1>
            <div className="ml-auto">
                <button
                    className="p-5 w-full"
                    onClick={() => navigate(`/login`)}>
                    Log In
                </button>
            </div>
        </nav>
    );
}