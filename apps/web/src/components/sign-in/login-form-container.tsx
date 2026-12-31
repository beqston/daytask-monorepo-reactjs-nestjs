import { Link, useNavigate } from "react-router-dom";
import Button from "../ui/button";
import lock1 from "/images/lock1.png";
import showPassword from "/images/show-password.png";
import usertag from "/images/usertag.png";
import { useState } from "react";
import Input from "../ui/input";
import { useAppDispatch } from "../../store/hooks";
import { loginUser } from "../../store/slices/authSlice";

interface LoginFormContainerProps{
    setErrorText:React.Dispatch<React.SetStateAction<string | null>>
}

export default function LoginFormContainer({ setErrorText }:LoginFormContainerProps){
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const[inputType, setInputType] = useState<"password" | "text">("password");
    
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    }

    async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setErrorText(null);
        try {
            await dispatch(loginUser(formData)).unwrap();
            localStorage.setItem("isLoggedIn", "true");
            navigate("/home", { replace: true });
        } catch (err) {
            setErrorText(typeof err === "string" ? err : "Login failed");
        }
    }

    function changeType(){
        setInputType(prev=> prev == "password" ? "text" : "password");
    }

    return(
        <>
            {/* welcome back heading */}
            <h2 className="text-2xl text-primary-pure-white mt-8">Welcome Back!</h2>

            {/* inputs container */}
            <form onSubmit={handleLogin}>
                <Input
                    onChange={handleChange}
                    changeType={changeType}
                    type="email"
                    htmlFor="email"
                    value={formData.email}
                    placeholder="fazzzil72@gmail.com"
                    text="Email Address"
                    leftImage={usertag}
                />
                <Input
                    onChange={handleChange}
                    changeType={changeType}
                    type={inputType}
                    htmlFor="password"
                    value={formData.password}
                    placeholder="Password"
                    text="Password"
                    leftImage={lock1}
                    rightImage={showPassword}
                />

                <p className="flex justify-end mt-1 text-primary-blue-100 text-[14px]">
                    <Link to="/forgot-password">Forgot Password?</Link>
                </p>

                <div className="bg-primary-yellow-100 cursor-pointer text-xl p-2 mt-4">
                    <Button bgColor="primary-yellow-100" color="primary-black-100" text="Log In" />
                </div>
            </form>
        </>
    )
}