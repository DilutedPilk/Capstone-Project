import LogIn from "../components/LogIn.jsx";
import { Link } from "react-router";

//fake login page, not using auth for current version. Might add at some point.

export default function LogInPage() {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="flex flex-col justify-center items-center w-100 bg-white shadow-xl rounded-lg">
                <LogIn />
                <div className="text-blue-500 hover:underline">
                    <Link to="/signup">No account? Click here!</Link>
                </div>
            </div>
        </div>
    )
}