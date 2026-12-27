import DayTask from "../components/day-task";
import ForgotPasswordForm from "../components/forgot-password/forgot-password-form";
import ForgotPasswordHead from "../components/forgot-password/forgot-password-head";
import PagesWrapper from "../components/ui/pages-wrapper";

export default function ForgotPassword(){

    return(
        <PagesWrapper>
            <ForgotPasswordHead />
            <DayTask justify="justify-center"/>
            <ForgotPasswordForm />
            
        </PagesWrapper>
    )
}