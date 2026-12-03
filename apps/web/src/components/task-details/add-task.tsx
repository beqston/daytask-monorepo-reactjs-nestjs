import { useNavigate } from "react-router-dom"

export default function AddTask(){
    const navigate = useNavigate();
    return(
        <div className="fixed bottom-0 bg-primary-blue-200 z-800 w-full h-29 lg:w-1/2 left-1/2 -translate-x-1/2 flex justify-center items-center">
            <button onClick={()=>navigate("/create-task")} className="bg-primary-yellow-100 inline-block w-4/5 h-3/5 font-medium text-xl">Add Task</button>
        </div>
    )
}