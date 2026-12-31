import { useSearchParams } from "react-router-dom";
import Input from "../ui/input";
import lock1 from "/images/lock1.png"
import showPassword from "/images/show-password.png"
import { useState } from "react";
import api from "../../api/api";
import { isAxiosError } from "axios";
import { Loading } from "../ui/loading";


const PATTERN = "(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,128}";

export default function ResetForm(){
    const[inputType, setInputType] = useState("password");
    const[error, setError] = useState<string | null>(null);
    const[loading, setLoading] = useState(false);
    const[message, setMessage] = useState<string | null>(null);
    const [query] = useSearchParams();
    const token = query.get('token');
    const[form, setForm] = useState({
        password:"",
        confirmPassword:""
    });

    function changeType(){
        setInputType(prev=>prev =="password" ? "text" : "password");
    }
    
    function handleChange(e:React.ChangeEvent<HTMLInputElement>){
        const { name, value} = e.target;
        setForm((prev)=>{
            return{
                ...prev,
                [name]:value
            }
        })
    }

    async function sendResetPassword(){
        try {
            if(form.password !== form.confirmPassword){
                setError("Passwords does not matches!");
                return;
            }
            const isMatchesPassword = form.password.match(PATTERN);
            if(!isMatchesPassword){
                setError("Please enter valid password!");
                return;
            }
            setLoading(true);
            const { data } = await api.post('/auth/reset-password', {password:form.password, token});
            setMessage(data.message ?? "Password reset successfully");
            setForm({
                password:"",
                confirmPassword:"",
            })

            setTimeout(()=>{
                setMessage(null);
            }, 10000)
        } catch (error) {
            let errorMessage = "Something went wrong!";
            if(isAxiosError(error)){
                const message = error.response?.data?.message;
                errorMessage = Array.isArray(message) ? message[0] : message;
            }
            setError(errorMessage);
            setTimeout(()=>{
                setError(null);
            }, 10000);
        }finally{
            setLoading(false);
        }
    }

    if(loading){
        <Loading />
    }
    
    return(
        <form className="mt-8">

            {/*New password */}
            <Input 
                onChange={handleChange} 
                htmlFor="password" 
                value={form.password} 
                pattern={PATTERN} 
                title="Enter Password" 
                leftImage={lock1} 
                rightImage={showPassword} 
                type={inputType} 
                placeholder="Enter Password" 
                changeType={changeType} 
            />
            {/* Confirm password */}
            <Input 
                onChange={handleChange} 
                htmlFor="confirmPassword" 
                value={form.confirmPassword} 
                pattern={PATTERN} 
                title="Confirm Password" 
                leftImage={lock1} 
                rightImage={showPassword} 
                type={inputType} 
                placeholder="Repeat Password" 
                changeType={changeType} 
            />
            {/* Send token with form */}
            <input type="hidden" name="token" value={token ?? ""} />

            <button 
                className="bg-primary-yellow-100 p-4 w-full text-primary-grey-300 font-medium text-xl transition-all duration-700 hover:opacity-90"
                onClick={sendResetPassword} 
                type="button"
            >
                Reset Password
            </button>
            {error && <p className="fixed right-1 top-1 p-2 bg-primary-black-100 text-red-300">{error}</p>}
            {message && <p className="fixed right-1 top-1 p-2 bg-primary-grey-300 text-green-400">{message}</p>}
        </form>
    )
}