import { useParams } from "react-router-dom";
import AddTask from "../components/task-details/add-task";
import ProgressSection from "../components/task-details/progress-section";
import ProjectDetails from "../components/task-details/project-details";
import TaskDetails, { type MembersType } from "../components/task-details/task-details";
import TaskDetailsHead from "../components/task-details/task-details-head";
// import TasksSection from "../components/task-details/tasks-section";
import PagesWrapper from "../components/ui/pages-wrapper";
import api from "../api/api";
import { lazy, Suspense, useEffect, useState } from "react";
import { isAxiosError } from "axios";
import { Loading } from "../components/ui/loading";
import ErrorMessage from "../components/error/error";
const TasksSection = lazy(()=> import('../components/task-details/tasks-section'));


interface TaskType{
    title: string;
    details: string;
    percentage: number;
    time: string;
    date: string;
    isCompleted: boolean;
    subtask?:string;
    members:MembersType[];
}
type ApiError = { message?: string | string[] };

export default function TaskDetailsPage(){
    const [task, setTask] = useState<TaskType>();
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const {id} = useParams();

    async function get_task() {
        try {
            setLoading(true);
            const response = await api.get<TaskType>(`/tasks/${id}`);
            setTask(response.data);
        } catch (error) {
            let errorMessage = "Something went wrong!";
            if (isAxiosError<ApiError>(error)) {
                const message = error.response?.data?.message;
                const text = Array.isArray(message) ? message[0] : message;
                errorMessage = text || errorMessage;
            }
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    }

    useEffect(()=>{
        get_task();
    }, []);

    if(loading){
        return <Loading />
    }
    if(error || typeof task == "undefined"){
        return<ErrorMessage text={error || "Something went wrong!"} />
    }

    return(
        <PagesWrapper>
            <TaskDetailsHead />
            <TaskDetails title={task.title} date={task.date} members={task.members}/>
            <ProjectDetails description={task.details} />
            <ProgressSection percentage={task.percentage}/>
            <Suspense fallback={<Loading/>}>
                <TasksSection />
            </Suspense>
            <AddTask />
        </PagesWrapper>
    )
}