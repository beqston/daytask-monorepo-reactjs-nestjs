import { isAxiosError } from "axios";
import { useEffect, useState } from "react"
import api from "../../api/api";
import { Loading } from "../ui/loading";
import ErrorMessage from "../error/error";

interface Member{
    id: string,
    fullName: string,
    imageUrl: string | null
}

interface Author{
    id: string,
    fullName: string,
    imageUrl: string | null
}

interface Task{
    id: string,
    title: string,
    details: string,
    percentage: number,
    time:string,
    date: string,
    isCompleted: boolean,
    authorId:string,
    subtask: string,
    createdAt: string,
    updatedAt: string,
    members:Member[],
    author: Author
}

export default function GetCompletedAllTasks(){
    const[tasks, setTasks] = useState<Task[]>([]);
    const[error, setError] = useState<string | null>(null);
    const[loading, setLoading] = useState<boolean>(false);

    async function getAllTasks(){
        setLoading(true);
        try {
            const { data } = await api.get("/tasks/completed");
            setTasks(data);
        } catch (error) {
            let errorMessage = "Somethimg went wrong!";
            if(isAxiosError(error)){
                const message = error.response?.data?.message;
                const text = Array.isArray(message)?message[0]:message;
                errorMessage=text;
            }
            setError(errorMessage);
        }finally{
            setLoading(false);
        }
    }

    useEffect(()=>{
        getAllTasks();
    }, []);


    if(loading){
        return <Loading />
    }

    if(error){
        return <ErrorMessage text={error} />
    }


    return(
        <div>
            {
                tasks.length == 0 && <div className="text-white text-3xl mt-4">Taks not found!</div>
            }

            {
                tasks.map((task)=>{
                    return(
                        <div key={task.id} className="text-primary-pure-white p-3 bg-primary-blue-200 m-2">
                            <h3>{task.title}</h3>
                            <p>{task.details}</p>
                        </div>
                    )
                })
            }
        </div>
    )
}