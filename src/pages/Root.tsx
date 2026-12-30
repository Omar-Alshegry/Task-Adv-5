import { useEffect, useState } from "react"
import { Outlet } from "react-router-dom"
import NavBar from "../components/Layouts/NavBar/NavBar"

const Root = () => {
    const [mode, setMode] = useState<boolean>(() => {
        const saved = localStorage.getItem("theme")
        return saved === "dark"
    })
    useEffect(() => {
        document.documentElement.classList.toggle("dark", mode)
        localStorage.setItem("theme", mode ? "dark" : "")
    }, [mode])
    return (
        <div className="font-Inter bg-white  dark:bg-myDarkColor min-h-screen">
            <div className="lg:mx-112">
                <NavBar mode={mode} setMode={setMode} />
                <Outlet />
            </div>
            
        </div>
    )
}

export default Root