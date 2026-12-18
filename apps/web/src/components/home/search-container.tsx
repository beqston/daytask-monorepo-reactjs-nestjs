import type { Task } from "../../types/task"

interface SearchContainerProps{
    searchedTasks:Task[];
}
export default function SearchContainer({searchedTasks}:SearchContainerProps){
    return(
        <div>
            <h2>search</h2>
            {
                searchedTasks.map(t=>{
                    return(
                        <div key={t.id}>
                            <h2>{t.title}</h2>
                        </div>
                    )
                })
            }
        </div>
    )
}