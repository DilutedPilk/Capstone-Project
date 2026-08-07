import SignUp from "../components/SignUp.jsx";
import LogIn from "../components/LogIn.jsx";

export default function LogInPage() {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="flex justify-around w-200 bg-green-200">
                <SignUp />
                <LogIn />
            </div>
        </div>
    )
}