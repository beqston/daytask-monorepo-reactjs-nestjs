import { useEffect, useState } from "react"
import { Loading } from "../ui/loading";
import ErrorMessage from "../error/error";
import api from "../../api/api";
import { isAxiosError } from "axios";
import type { Task } from "../../types/task";
import AllPendingTasksMembers from "./members";
import ProjectProgress from "../project-progress";
import { useNavigate } from "react-router-dom";

const STEP = 4;
export default function GetAllPendingTasks(){
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [qnt, setQnt] = useState(STEP);
    const[tasks, setTasks] = useState<Task[]>([]);
    const[hasMore, setHasMore] = useState(false);
    const navigate = useNavigate();

    useEffect(()=>{
        async function getPendingTasks(){
            setError(null);
            setLoading(true);
            try {
                const { data } = await api.get(`/tasks/pending?qnt=${qnt}`);
                setTasks(data);
                setHasMore(data.length>=qnt);
                console.log(tasks)
            } catch (error) {
                let erorrMessage = "Something went wrong!";
                if(isAxiosError(error)){
                    const message = error.response?.data?.message;
                    erorrMessage = Array.isArray(message)?message[0]:message;
                    setError(erorrMessage);
                }
            }finally{
                setLoading(false);
            }
        }

        getPendingTasks();

    }, [qnt]);

    useEffect(()=>{
        function handleScroll(){
            const scrolled = window.scrollY + window.innerHeight;
            const total = document.documentElement.scrollHeight;
            if(scrolled> total - 100 && !loading && hasMore){
                setQnt(prev=>prev+STEP);
            }
        }

        window.addEventListener("scroll", handleScroll);
        return ()=>{
            window.removeEventListener("scroll", handleScroll);
        }
    }, [loading, hasMore])   

    if(loading && tasks.length==0){
        return <Loading />
    }

    if(error){
        return <ErrorMessage text={error} />
    }
    return(
        <div className="mt-4">
            {tasks.length == 0 && <div className="text-white text-2xl font-bold">Pending Tasks not found!</div>}
            {
               tasks.map(task=>{
                   return(
                       <div onClick={()=>navigate(`/task-details/${task.id}`)} key={task.id} className="grid grid-cols-[3fr_1fr] text-primary-pure-white mb-2 bg-primary-grey-300 p-2 cursor-pointer">
                           <div>
                                <h4 className="text-2xl">{task.title}</h4>
                                <p>{task.details}</p>
                                {
                                    task.subtask && <p>{task.subtask}</p>  
                                }                                  
                                <div className="flex flex-col">
                                   <span className="text-primary-white-400">Due on: {task.date}</span>
                                   <span className="text-primary-white-400">Time: {task.time}</span>
                                </div>
                                <div className="flex gap-2 items-center">
                                    <span>Team members:</span>
                                    <AllPendingTasksMembers members={task.members} />
                                </div>
                           </div>
                           <ProjectProgress key={task.id} strokeWidth={4} percentage={task.percentage || 0} size={100} />
                       </div>
                   )
               })
            }
        </div>
    )
}