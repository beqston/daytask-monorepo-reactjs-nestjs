import { Link } from "react-router-dom";

export default function SignUpWrapper(){
    return(
        <>
            {/* sign up container */}
            <div className="mt-8 flex justify-center gap-1">
                <p className="text-primary-blue-100">Don’t have an account? </p>
                <Link className="text-primary-yellow-100" to="/sign-up">Sign Up</Link>
            </div>
        </>
    )
}