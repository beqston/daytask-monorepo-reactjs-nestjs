import { Link } from "react-router-dom";

export default function OngoingProjectsHead(){
    return(
        <div className='flex justify-between mt-8'>
            <h3 className='text-primary-pure-white text-3xl font-bold'>Ongoing Projects</h3>
            <Link className='text-primary-yellow-100' to={'/all-pending-tasks'}>See all</Link>
        </div>
    )
}