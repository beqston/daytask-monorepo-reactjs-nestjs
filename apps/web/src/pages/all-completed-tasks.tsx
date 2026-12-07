import AllCompletedTasksHead from "../components/all-completed-tasks/all-completed-tasks-head";
import Navbar from "../components/ui/navbar";
import PagesWrapper from "../components/ui/pages-wrapper";

export default function AllCompletedTasks(){
    return(
        <PagesWrapper>
            <AllCompletedTasksHead/>
            <Navbar />
        </PagesWrapper>
    )
}