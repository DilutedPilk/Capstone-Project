import SignUp from "../components/SignUp.jsx";

import { Link } from "react-router";

export default function SignUpPage() {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="flex flex-col justify-center items-center w-100 bg-white shadow-xl rounded-lg">
                <SignUp />
                <div className="text-blue-500 hover:underline">
                    <Link to="/login">Have an account? Click here!</Link>
                </div>
            </div>
        </div>
    )
}