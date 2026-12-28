import DayTask from "../components/day-task";
import { useState } from "react";
import { Loading } from "../components/ui/loading";
import ErrorMessage from "../components/error/error";
import { useAppSelector } from "../store/hooks";
import LoginFormContainer from "../components/sign-in/login-form-container";
import LoginWithGoogle from "../components/sign-in/login-with-google";
import SignUpWrapper from "../components/sign-in/sign-up-wrapper";
import AutthContentWrapper from "../components/ui/auth-content-wrapper";
import AuthPagesContainer from "../components/ui/auth-pages-container";
import ContinueLineWrapper from "../components/sign-in/continue-line-wrapper";

export default function SignIn() {
    const { loading } = useAppSelector(state => state.auth);
    const [errorText, setErrorText] = useState<string | null>(null);

    return (
        <AuthPagesContainer>
            <AutthContentWrapper>
                {/* daily task logo */}
                <DayTask justify="justify-center" />
                
                {/* Sign in form container */}
                <LoginFormContainer setErrorText={setErrorText} />

                {/* continue with google line */}
                <ContinueLineWrapper />

                <LoginWithGoogle setErrorText={setErrorText} />
                <SignUpWrapper />
            </AutthContentWrapper>
            
            {loading && <Loading />}
            {/* Handle error */}
            {errorText && <ErrorMessage text={errorText} />}
        </AuthPagesContainer>
    );
}