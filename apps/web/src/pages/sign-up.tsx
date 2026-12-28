import DayTask from "../components/day-task";
import { useState } from "react";
import { Loading } from "../components/ui/loading";
import ErrorMessage from "../components/error/error";
import AuthPagesContainer from "../components/ui/auth-pages-container";
import AutthContentWrapper from "../components/ui/auth-content-wrapper";
import SignUpFormContainer from "../components/sign-up/sign-up-form-container";
import ContinueSignUpWrapper from "../components/sign-up/continue-sign-up-wrapper";
import LoginWithGoogle from "../components/sign-in/login-with-google";
import ForgotPasswordWrapper from "../components/sign-up/forgor-password-wrapper";

export default function SignUp(){
    const [loading, setLoading] = useState(false);
    const [errorText, setErrorText] = useState<string | null>(null);

    return(
        <AuthPagesContainer>
            <AutthContentWrapper>

                {/* dayli task logo */}
                <DayTask justify="justify-center"/>

                {/*Sign up form container */}
                <SignUpFormContainer setLoading={setLoading} setErrorText={setErrorText} />

                {/*continue lines  */}
                <ContinueSignUpWrapper />

                {/* google autorization */}
                <LoginWithGoogle setErrorText={setErrorText} />

                {/* restore password container */}
                <ForgotPasswordWrapper />
                
            </AutthContentWrapper>
            {loading && <Loading />}
            {errorText && <ErrorMessage text={errorText} />}
        </AuthPagesContainer>
    )
}
