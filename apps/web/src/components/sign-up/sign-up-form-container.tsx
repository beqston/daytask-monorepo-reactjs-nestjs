import { Link, useNavigate } from "react-router-dom";
import Input from "../ui/input";
import Button from "../ui/button";
import React, { useState } from "react";
import api from "../../api/api";
import { useAppDispatch } from "../../store/hooks";
import { setUser } from "../../store/slices/authSlice";
import lock1 from "/images/lock1.png"
import userImage from "/images/user.png"
import ticksquare from "/images/ticksquare.png"
import showPassword from "/images/show-password.png"
import usertag from "/images/usertag.png"

interface SignUpFormContainerProps{
    setLoading:React.Dispatch<React.SetStateAction<boolean>>;
    setErrorText:React.Dispatch<React.SetStateAction<string | null>>;
}

export default function SignUpFormContainer({ setLoading, setErrorText }:SignUpFormContainerProps){
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const[passwordType, setPasswordType] = useState("password");

    const [formData, setFormData] = useState({
        fullName:"",
        email:"",
        password:""
    });

    function handleChange(e:React.ChangeEvent<HTMLInputElement>){
        const { name, value } = e.target;
        setFormData((prev)=> ({
            ...prev,
            [name]:value
        }))
    }

    async function handleSubmit(e: React.FormEvent){
        e.preventDefault();
        try {
            setLoading(true);
            const response = await api.post('/users', formData);
            localStorage.setItem("isLoggedIn", "true");
            dispatch(setUser(response.data));
            navigate('/home', {replace:true});
        } catch (err:any) {
            const responseMessage = err.response?.data?.message;
            const errorMessage = Array.isArray(responseMessage) 
            ? responseMessage[0] 
            : (responseMessage || err.message || "Something went wrong");
            
            setErrorText(errorMessage);
        }finally{
            setLoading(false);
            setTimeout(()=>{
                setErrorText("");
            }, 8000)
        }
    }

    function handleChangeType(){
        setPasswordType(prev=>prev=="password"?"text":"password")
    }

    return(
        <>
            {/* welcome back heading */}
            <h2 className="text-2xl text-primary-pure-white mt-8">Create your account</h2>

            {/* inputs container */}
            <form className="flex flex-col gap-2" onSubmit={handleSubmit}>
                <Input onChange={handleChange} type="text" htmlFor="fullName" placeholder="Fazil Laghari" text="Full Name" leftImage={userImage} value={formData.fullName} pattern="(?=.{1,48}$)[a-zA-Z]+( [a-zA-Z]+)+" title="FullName must contain only Latin letters and at least one space!"/>
                <Input onChange={handleChange} type="email" htmlFor="email"  placeholder="fazzzil72@gmail.com" text="Email Address" leftImage={usertag} value={formData.email} pattern="(?=.{1,254}$)[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,24}" title="please provide valid email! max character must be 254" />
                <Input onChange={handleChange} type={passwordType} htmlFor="password" placeholder="Password" text="Password" leftImage={lock1}  rightImage={showPassword} changeType={handleChangeType} value={formData.password} pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,128}" title="Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character! max character must be 128" />

                <p className="flex justify-end mt-1 text-primary-blue-100 text-[14px] ">
                    <Link to={'/forgot-password'}>Forgot Password?</Link>
                </p>
                {/* sign up button congainer */}
                <div className="bg-primary-yellow-100 cursor-pointer text-xl text-center font-medium p-2 mt-4">
                    <Button bgColor="primary-yellow-100" color="primary-black-100" text="Sign Up"/>
                </div>

                {/* checkbox container */}
                <div className="flex gap-4 mt-4 items-start">
                    <label htmlFor="checkbox" className="relative cursor-pointer">
                        <input
                            type="checkbox"
                            name="checkbox"
                            id="checkbox"
                            className="sr-only peer"
                        />
                        <img
                            width={24}
                            height={24}
                            src={ticksquare}
                            alt="tick-square"
                            className="opacity-30 peer-checked:opacity-100 transition-opacity"
                        />
                    </label>
                    <p className="text-primary-blue-100">
                        I have read & agreed to DayTask{" "}
                        <span className="text-primary-yellow-100">
                            Privacy Policy, Terms & Condition
                        </span>
                    </p>
                </div>
            </form>
        </>
    )
}