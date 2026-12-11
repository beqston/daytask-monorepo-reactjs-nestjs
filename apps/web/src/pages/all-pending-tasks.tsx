import AllPendingTasksHead from "../components/all-pending-tasks/all-pending-tasks-head";
import GetAllPendingTasks from "../components/all-pending-tasks/get-all-pending-tasks";
import Navbar from "../components/ui/navbar";
import PagesWrapper from "../components/ui/pages-wrapper";

export default function AllPendingTasks(){
    return(
        <PagesWrapper>
            <AllPendingTasksHead />
            <GetAllPendingTasks />
            <Navbar />
        </PagesWrapper>
    )
}