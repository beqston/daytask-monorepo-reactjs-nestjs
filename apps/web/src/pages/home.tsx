import CompleteTask from '../components/home/complete-task'
import Navbar from '../components/ui/navbar'
import PendingTasksContainer from '../components/home/pending-tasks-container'
import PagesWrapper from '../components/ui/pages-wrapper'
import HomeHead from '../components/home/home-head'
import InputContainer from '../components/home/input-container'
import CompleteTaskHead from '../components/home/complete-task-head'
import CompleteTasksWrapper from '../components/home/complete-tasks-wrapper'
import OngoingProjectsHead from '../components/home/ongoing-projects-head'
import PendingTasksWrapper from '../components/home/pending-tasks-wrapper'
import { useState } from 'react'
import SearchContainer from '../components/home/search-container'


export default function Home(){
    const[isSearch, setIsSearch] = useState(true);
    const[searchedTasks, setSearchedTasks] = useState([]);
    return(
       <PagesWrapper>

            {/* head of home page */}
            <HomeHead />
            {/* input container */}
            <InputContainer isSearch={isSearch} setIsSearch={setIsSearch} />

            {
                !isSearch ? (
                    <>

                        {/* complete task head */}
                        <CompleteTaskHead />

                        {/* complete tasks */}
                        <CompleteTasksWrapper>
                            <CompleteTask />
                        </CompleteTasksWrapper>

                        <PendingTasksWrapper>
                            {/* ongoing projects head */}
                            <OngoingProjectsHead />

                            {/* ongoing projects container */}
                            <PendingTasksContainer  />
                        </PendingTasksWrapper>
                    </>
                ):(<SearchContainer />)
            }

            <Navbar />
       </PagesWrapper>
    )
}