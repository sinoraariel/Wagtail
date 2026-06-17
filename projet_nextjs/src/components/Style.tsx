import { PropsWithChildren } from "react"

export  const Layout = (props: PropsWithChildren) => {
    return(
        <div className="flex p-4 flex-col gap-4 max-w-md mx-auto border-x min-h-full">
            {props.children}
        </div>
    )
}