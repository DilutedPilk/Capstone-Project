import SignUp from "../components/SignUp.jsx";
import LogIn from "../components/LogIn.jsx";

export default function LogInPage() {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="flex justify-center h-50">
                <SignUp />
                <LogIn />
            </div>
        </div>
    )
}