import { isAxiosError } from "axios";
import { useState } from "react"
import api from "../../api/api";

export default function GetCompletedAllTasks(){
    const[tasks, setTasks] = useState();
    const[error, setError] = useState<string | null>(null);
    async function getAllTasks(){
        try {
            const { data } = await api.get("/tasks");
            console.log(data);
            
        } catch (error) {
            let errorMessage = "Somethimg went wrong!";
            if(isAxiosError(error)){
                const message = error.response?.data?.message;
                const text = Array.isArray(message)?message[0]:message;
                errorMessage=text;
            }
            setError(errorMessage);
        }
    }
    return(
        <div>

        </div>
    )
}