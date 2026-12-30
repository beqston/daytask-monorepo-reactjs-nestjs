import { useSearchParams } from "react-router-dom";
import Input from "../ui/input";
import lock1 from "/images/lock1.png"
import showPassword from "/images/show-password.png"
import { useState } from "react";
import api from "../../api/api";
import { isAxiosError } from "axios";


const PATERN = "(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,128}";

export default function ResetForm(){
    const[inputType, setInputType] = useState("password");
    const[error, setError] = useState<string | null>(null);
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
            const isMatchesPassword = form.password.match(PATERN);
            if(!isMatchesPassword){
                setError("Please enter valid password!");
                return;
            }
            const res = await api.post('/auth/reset-password', {password:form.password});
            console.log(res)
        } catch (error) {
            let errorMessage = "Something went wrong!";
            if(isAxiosError(error)){
                const message = error.response?.data?.message;
                errorMessage = Array.isArray(message) ? message[0] : message;
            }
            setError(errorMessage);
        }
    }
    
    return(
        <form className="mt-8">
            <Input onChange={handleChange} htmlFor="password" pattern={PATERN} title="Enter Password" leftImage={lock1} rightImage={showPassword} type={inputType} placeholder="Enter Password" changeType={changeType} />
            <Input onChange={handleChange} htmlFor="confirmPassword" pattern={PATERN} title="Confirm Password" leftImage={lock1} rightImage={showPassword} type={inputType} placeholder="Repeat Password" changeType={changeType} />
            <input type="hidden" name="token" value={token ?? ""} />
            <button 
                className="bg-primary-blue-100 p-4 w-full text-primary-grey-300 font-medium text-xl transition-all duration-700 hover:opacity-90"
                onClick={sendResetPassword} 
                type="button"
            >
                Reset Password
            </button>
            {error && <p className="fixed right-1 top-1 p-2 text-red-300">{error}</p>}
        </form>
    )
}