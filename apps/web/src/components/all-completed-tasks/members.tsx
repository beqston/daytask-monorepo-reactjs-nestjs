import profileDefault from "/images/profile-default.png"

interface MemberType{
    id:string;
    fullName:string;
    imageUrl:string | null;
}

interface AllComppletedTasksMembersType{
    members:MemberType[]
}

export default function AllComppletedTasksMembers({members}:AllComppletedTasksMembersType){
    return(
        <div className="flex">
            {members.map(m=>{
                return(
                    <div key={m.id} className="w-5 h-5 relative group">
                        <img referrerPolicy="no-referrer" className="object-fill w-full h-full rounded-full" src={m.imageUrl || profileDefault} alt="profile-image"/>
                        {/* tooltip */}
                        <span className="hidden absolute whitespace-nowrap text-[12px] left-1/2 -translate-x-1/2 bg-black -top-5 p-1 rounded-xs z-10 group-hover:inline-block">{m.fullName}</span>
                    </div>
                )
            })}
        </div>
    )
}