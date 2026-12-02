import type { MembersType } from "../../pages/tassk-details";
import profileDefault from "/images/profile-default.png";

interface ProjectMembersProps {
    members: MembersType[];
}

export default function ProjectMembers({ members }: ProjectMembersProps) {
    return (
        <div className="flex -space-x-1 p-1 min-h-fit">
            {members.map((member, index) => (
                <div key={index} className="relative group">
                    <span
                        className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-1
                                   hidden group-hover:block z-10 whitespace-nowrap
                                   rounded bg-black px-1.5 py-0.5 text-[10px] text-white"
                    >
                        {member.fullName}
                    </span>

                    <img
                        src={member.imageUrl || profileDefault}
                        alt={member.fullName}
                        referrerPolicy="no-referrer"
                        className="w-4 h-4 rounded-full ring-2 ring-white object-cover"
                    />
                </div>
            ))}
        </div>
    );
}