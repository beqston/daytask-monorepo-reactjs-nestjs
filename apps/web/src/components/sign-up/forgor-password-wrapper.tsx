import { Link } from "react-router-dom";

export default function ForgotPasswordWrapper(){
    return(
        <div className="mt-8 flex justify-center gap-1">
                <p className="text-primary-blue-100">Don’t have an account? </p>
                <Link className="text-primary-yellow-100" to={'/sign-in'}>Sign In</Link>
        </div>
    )
}