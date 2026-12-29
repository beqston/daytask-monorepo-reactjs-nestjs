import { useSearchParams } from "react-router-dom";
import Input from "../ui/input";
import lock1 from "/images/lock1.png"
import showPassword from "/images/show-password.png"
import { useState } from "react";


const PATERN = "(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,128}";

export default function ResetForm(){
    const[inputType, setInputType] = useState("password");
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

    
    return(
        <form className="mt-8">
            <Input onChange={handleChange} htmlFor="password" pattern={PATERN} title="Enter Password" leftImage={lock1} rightImage={showPassword} type={inputType} placeholder="Enter Password" changeType={changeType} />
            <Input onChange={handleChange} htmlFor="confirmPassword" pattern={PATERN} title="Confirm Password" leftImage={lock1} rightImage={showPassword} type={inputType} placeholder="Repeat Password" changeType={changeType} />
            <input type="hidden" name="token" value={token ?? ""} />
            <button className="bg-primary-blue-100 p-4 w-full text-primary-grey-300 font-medium text-xl transition-all duration-700 hover:opacity-90">
                Reset Password
            </button>
        </form>
    )
}