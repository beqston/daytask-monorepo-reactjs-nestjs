import { useState } from "react"
import api from "../../api/api"
import { isAxiosError } from "axios";
import ErrorMessage from "../error/error";

export default function ForgotPasswordForm(){
    const[email, setEmail] = useState("");
    const[loading, setLoading] = useState(false);
    const[message, setMessage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    async function handleForgotPassword(){
        try {
            setLoading(true);
            const { data } = await api.post("/auth/forgot-password", {email});
            setMessage(data.message);
            setEmail("");
        } catch (error) {
            let text = "Something Went Wrong!";
            if(isAxiosError(error)){
                let message = error.response?.data?.message;
                text = Array.isArray(message) ? message[0] : message;
            }
            setError(text);
        }finally{
            setTimeout(() => {
                setMessage(null);
                setError(null);
            }, 12000);
            setLoading(false);
        }
    }

    return(
        <form className="mt-4 flex flex-col gap-2">
            <input 
                className="bg-primary-blue-200 w-full p-2 placeholder:text-primary-pure-white"
                onChange={(e)=>setEmail(e.target.value)} 
                value={email}
                type="email" 
                name="email" 
                placeholder="Enter email" 
            />
            <button 
                className="text-primary-pure-white bg-primary-grey-300 p-2 transition-all duration-400 hover:bg-[#2c6e49]"
                type="button" 
                onClick={handleForgotPassword}
            >
                {loading?"Sending...":"Send"}
            </button>

            {message && <p className="fixed right-1 top-1 p-4 bg-primary-blue-200 text-[#2c6e49]">{message}</p>}
            {error && <ErrorMessage text={error}/>}
        </form>
    )
}