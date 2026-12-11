import { useEffect, useState } from "react";
import Task from "./task";
import api from "../../api/api";
import { isAxiosError } from "axios";

interface TasksType {
    id: string;
    title: string;
    isCompleted: boolean;
}

const STEP = 4;

export default function TasksSection() {
    const [tasks, setTasks] = useState<TasksType[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [qnt, setQnt] = useState(3);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);

    useEffect(() => {
        async function getTasks() {
            setLoading(true);
            try {
                const { data } = await api.get(`/tasks/my-tasks?qnt=${qnt}`);
                setTasks(data);                    
                setHasMore(data.length >= qnt);
                setError(null);
            } catch (error) {
                let errorMessage = "Something went wrong!";
                if (isAxiosError(error)) {
                    const message = error.response?.data?.message;
                    const text = Array.isArray(message) ? message[0] : message;
                    errorMessage = text || errorMessage;
                }
                setError(errorMessage);
            } finally {
                setLoading(false);
            }
        }
        getTasks();
    }, [qnt]);

    useEffect(() => {
        function handleScroll() {
            const scrolled = window.scrollY + window.innerHeight;
            const total = document.documentElement.scrollHeight;

            if (scrolled >= total - 100 && !loading && hasMore) {
                setQnt(prev => prev + STEP);
            }
        }
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [loading, hasMore]);

    return (
        <section className="mt-8">
            <h3 className="text-primary-pure-white text-xl font-medium">All Tasks</h3>

            {tasks.length === 0 && !error && !loading && (
                <div className="py-2 text-2xl font-medium text-primary-blue-100">Tasks not found!</div>
            )}

            {error && (
                <div className="py-2 text-2xl font-medium text-red-400">{error}</div>
            )}

            {tasks.map(task => (
                <Task key={task.id} title={task.title} isCompleted={task.isCompleted} />
            ))}

            {loading && <div className="py-2 text-primary-blue-100">Loading...</div>}
        </section>
    );
}