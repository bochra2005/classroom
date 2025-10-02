import type {ReactNode} from "react";
type ButtonProps = {
    children: ReactNode;
    onClick:() => void;
}
export function Button ({children , onClick}: ButtonProps){
    return <button onClick={onclick} className="flex rounded-full bg-blue-700 text-white px-4 py-2 cursor-pointer">{children}</button>;
}