import { useNavigate } from "react-router-dom";
import type { Task } from "../../types/task"
import { Loading } from "../ui/loading";
import profile from '/images/profile-default.png'
import ProjectProgress from "../project-progress";

interface SearchContainerProps{
    searchedTasks:Task[];
    loading:boolean;
}
export default function SearchContainer({searchedTasks, loading}:SearchContainerProps){
    const navigate = useNavigate();

    if(loading){
        return <Loading />
    }

    return(
        <div>
            <h2 className="text-white font-bold text-2xl">Search Result:</h2>
            {
                searchedTasks.map(task=>{
                    return(
                        <article 
                            key={task.id} 
                            onClick={()=>navigate("/task-details/"+task.id)}
                            className='text-primary-pure-white bg-primary-grey-300 flex flex-col gap-8 p-8 mt-8 cursor-pointer'
                            >
                            <h2 className='text-3xl first-letter:uppercase'>{task.title}</h2>
                            <div className="flex justify-between">
                                <div className="flex flex-col gap-2">
                                    <p className='text-xl'>Team members</p>
                                    <div className='flex relative -space-x-2 w-full'>
                                        {
                                            task.members.map(member=>{
                                                return(
                                                    <div key={member.id} className='relative group'>
                                                        <img
                                                        referrerPolicy='no-referrer'
                                                        className='rounded-[50%] w-4 h-4 md:w-5 md:h-5 cursor-pointer'
                                                        src={member.imageUrl || profile}
                                                        alt="members"
                                                        />
                                                        {/* Tooltip */}
                                                        <div className='absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block 
                                                                        bg-black text-white text-xs rounded px-2 py-1 whitespace-nowrap z-10'>
                                                        {member.fullName}
                                                        </div>
                                                    </div>
                                                )
                                            })
                                        }
                                    </div>
                                    {
                                        task.subtask && <p>{task.subtask}</p>
                                    }
                                    <div className="flex">
                                        <p className="font-bold">Time: <span className="text-primary-grey-200">{task.time}</span></p>
                                        <p className="font-bold">Due: <span className="text-primary-grey-200">{task.date}</span></p>
                                    </div>

                                    <p className="flex gap-2">
                                        <span className="font-medium">Task Status:</span>
                                        <span>{task.isCompleted?"Completed":"Pending"}</span>
                                    </p>

                                </div>

                                {/* progress  */}
                                <ProjectProgress percentage={task.percentage || 0} />
                            </div>
                        </article>
                    )
                })
            }
        </div>
    )
}