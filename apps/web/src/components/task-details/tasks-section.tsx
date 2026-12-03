import { useEffect, useState } from "react";
import Task from "./task";
import api from "../../api/api";
import { isAxiosError } from "axios";


interface TasksType{
    title: string;
    isCompleted: boolean;
}
export default function TasksSection(){
    const [tasks, setTasks] = useState<TasksType[]>([]);
    const[loading, setLoading] = useState(false);
    const[error, setError] = useState<string | null>(null);

    async function getAllTasks(){
        try {
            setLoading(true);
            const {data} = await api.get('/tasks/my-tasks');
            setTasks(data);
        } catch (error) {
            let errorMessage = "Something went wrong!";
            if(isAxiosError(error)){
                const message = error.response?.data?.message;
                const text = Array.isArray(message)?message[0]:message;
                errorMessage = text || errorMessage;
            }
            setError(errorMessage);
        }finally{
            setLoading(false)
        }
    }

    useEffect(()=>{
        getAllTasks();
    }, []);

    return(
        <section className="mt-8">
            {/* section head title */}
            <h3 className="text-primary-pure-white text-xl font-medium">All Tasks</h3>

            {/* all tasks */}

            {
                tasks?.map((task, index)=> <Task key={index} title={task.title} isCompleted={task.isCompleted} />)
            }
        </section>
    )
}