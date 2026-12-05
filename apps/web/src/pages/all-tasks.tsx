import AllTasksHead from "../components/all-tasks/all-tasks-head";
import Navbar from "../components/ui/navbar";
import PagesWrapper from "../components/ui/pages-wrapper";

export default function AllTasks(){
    return(
        <PagesWrapper>
            <AllTasksHead/>
            <Navbar />
        </PagesWrapper>
    )
}