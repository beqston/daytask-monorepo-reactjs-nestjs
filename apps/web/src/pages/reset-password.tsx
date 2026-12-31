import DayTask from "../components/day-task";
import NavigatePages from "../components/reset-password/navigate-pages";
import ResetForm from "../components/reset-password/reset-form";
import PagesWrapper from "../components/ui/pages-wrapper";

export default function ResetPassword(){
    return(
        <PagesWrapper>
            <DayTask justify="justify-center"/>
            <ResetForm />
            <NavigatePages />
        </PagesWrapper>
    )
}