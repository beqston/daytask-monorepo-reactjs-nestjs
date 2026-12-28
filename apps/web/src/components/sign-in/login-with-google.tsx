import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../store/hooks";
import { useGoogleLogin } from "@react-oauth/google";
import { googleLoginUser } from "../../store/slices/authSlice";

interface LoginWithGoogleProps {
    setErrorText: React.Dispatch<React.SetStateAction<string | null>>
}

export default function LoginWithGoogle({ setErrorText }:LoginWithGoogleProps){
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const triggerGoogleLogin = useGoogleLogin({
        onSuccess: async (tokenResponse) => {
            setErrorText(null);
            try {
                await dispatch(googleLoginUser(tokenResponse.access_token)).unwrap();
                localStorage.setItem("isLoggedIn", "true");
                localStorage.setItem("isGoogleLogin", "true");
                navigate("/home", { replace: true });
            } catch (err) {
                setErrorText(typeof err === "string" ? err : "Google login failed");
            }
        },
        onError: () => {
            setErrorText("Google sign-in was cancelled or failed");
        },
    });

    return(
        <>
            {/* google authorization */}
            <div className="mt-8 border border-white">
                <button onClick={()=>triggerGoogleLogin()} className="w-full flex gap-4 justify-center text-white p-4">
                    <img src="/images/google.png" alt="google" />
                    <span>Google</span>
                </button>
            </div>
        </>
    )
}