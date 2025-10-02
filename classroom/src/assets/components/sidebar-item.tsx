import type { ReactNode } from "react";

type SidebarItemProps= {
    icon : ReactNode;
    title : string;
};

export function SidebarItem(
    {icon,title}:SidebarItemProps){
    return (
        <div className="w-full flex items-center gap-6">
            <div className="flex items-center gap-2">{icon}</div>
            <div className=" flex  text-xl font-medium">{title}</div>
        </div>

    )

 }

