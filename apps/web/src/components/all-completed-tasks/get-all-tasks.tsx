import { isAxiosError } from "axios";
import { useEffect, useState } from "react"
import api from "../../api/api";
import { Loading } from "../ui/loading";
import ErrorMessage from "../error/error";
import AllComppletedTasksMembers from "./members";
import ProjectProgress from "../project-progress";
import { useNavigate } from "react-router-dom";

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
const STEP = 4;
export default function GetCompletedAllTasks(){
    const[tasks, setTasks] = useState<Task[]>([]);
    const[error, setError] = useState<string | null>(null);
    const[loading, setLoading] = useState<boolean>(false);
    const navigate = useNavigate();
    const[qnt, setQnt]= useState(STEP);
    const[hasMore, sethasMore] = useState(false);



    useEffect(()=>{
        async function getAllTasks(){
            setLoading(true);
            try {
                const { data } = await api.get(`/tasks/completed?qnt=${qnt}`);
                setTasks(data);
                sethasMore(data.length >=qnt);
                setError(null);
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
        getAllTasks();
    }, [qnt]);

    useEffect(()=>{
        function handleScroll(){
            const scrolled = window.scrollY +  window.innerHeight;
            const total = document.documentElement.scrollHeight;
            if(scrolled>= total - 100 && !loading && hasMore){
                setQnt(prev => prev + STEP);
            }
        }
        window.addEventListener("scroll", handleScroll);
        return ()=>{
            window.removeEventListener("scroll", handleScroll);
        }
    }, [qnt])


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
                        <div onClick={()=>navigate(`/task-details/${task.id}`)} key={task.id} className="bg-primary-blue-200 m-2 grid grid-cols-[3fr_1fr] cursor-pointer">
                            <div className="text-primary-pure-white p-3  flex flex-col gap-3">
                                <h3 className="text-3xl">{task.title}</h3>
                                <p>{task.details}</p>
                                <div className="flex gap-2 items-center">
                                    <h4 className="text-xl text-primary-grey-100">All Members</h4>
                                    <AllComppletedTasksMembers members={task.members} />
                                </div>
                            </div>
                            <ProjectProgress percentage={100} key={task.id} size={80} strokeWidth={3} />
                        </div>
                    )
                })
            }
        </div>
    )
}