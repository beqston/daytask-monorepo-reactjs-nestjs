import AllCompletedTasksHead from "../components/all-completed-tasks/all-completed-tasks-head";
import GetCompletedAllTasks from "../components/all-completed-tasks/get-all-tasks";
import Navbar from "../components/ui/navbar";
import PagesWrapper from "../components/ui/pages-wrapper";

export default function AllCompletedTasks(){
    return(
        <PagesWrapper>
            <AllCompletedTasksHead/>
            <GetCompletedAllTasks />
            <Navbar />
        </PagesWrapper>
    )
}