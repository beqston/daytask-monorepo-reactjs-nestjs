import { useNavigate } from 'react-router-dom'
import arrow from '/images/arrowleft.png'

export default function ForgotPasswordHead(){
    const navigate = useNavigate();
    return(
        <div className="flex justify-between pt-4 items-center mb-4">
            <div onClick={()=>navigate(-1)} className="w-6 h-6 cursor-pointer">
                <img src={arrow} className="object-fill w-fulll h-full" alt="arrow" />
            </div>
            <h1 className="text-primary-pure-white text-2xl">Forgot Password</h1>
            <div className="w-6 h-6 invisible">
            </div>
        </div>
    )
}