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
    const[error, setError] = useState<string | null>(null);

    async function getAllTasks(){
        try {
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
        }
    }

    useEffect(()=>{
        getAllTasks();
    }, []);

    return(
        <section className="mt-8">
            {/* section head title */}
            <h3 className="text-primary-pure-white text-xl font-medium">All Tasks</h3>

            {/* if is not tasks */}
            {
                tasks.length == 0 && !error && <div className="py-2 text-2xl font-medium text-primary-blue-100">Tasks not found!</div>
            }

            {/* if is error */}

            {

                error && <div className="py-2 text-2xl font-medium text-red-400">{error}</div>
            }

            {/* all tasks */}

            {
                tasks.length > 0 && tasks?.map((task, index)=> <Task key={index} title={task.title} isCompleted={task.isCompleted} />)
            }
        </section>
    )
}