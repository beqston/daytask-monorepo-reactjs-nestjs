import { useState } from "react"

const STEP = 4;
export default function GetAllPendingTasks(){
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [qnt, setQnt] = useState(STEP);
    const[tasks, setTasks] = useState([]);
    return(
        <div>
            get all tasks
        </div>
    )
}