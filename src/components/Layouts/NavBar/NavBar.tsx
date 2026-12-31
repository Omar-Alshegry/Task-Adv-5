import { NavLink } from "react-router-dom"
import { FiSun } from "react-icons/fi"
import { FaBars } from "react-icons/fa"
import { useState } from "react"
import { IoClose, IoMoonOutline } from "react-icons/io5"

interface navProps {
    mode: boolean
    setMode: React.Dispatch<React.SetStateAction<boolean>>
}
const NavBar = ({mode ,setMode} : navProps) => {
    const [show , setShow] = useState<boolean>(false)
    const linkBase = "text-[18px] lg:text-[20px] font-normal leading-24 transition-colors duration-200"
    const linkInactive = "text-myTextColor dark:text-white hover:bg-myTextColor dark:hover:bg-white hover:text-white dark:hover:text-myTextColor hover:p-8 hover:rounded-sm"
    const linkActive = "text-white dark:text-myTextColor bg-myTextColor dark:bg-white p-8 rounded-sm"
    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 flex justify-between items-center bg-white dark:bg-myDarkColor ${show ? "" : "pt-20 px-20"} lg:pt-30 lg:px-90`}>

            {
                show ? null : (
                    <h2 className="lg:block text-myTextColor dark:text-white text-[18px] lg:text-[20px] font-semibold leading-24">Omar</h2>
                )
            }
            <div className="hidden md:flex items-center gap-18">
                <ul className="flex items-center gap-14">
                    <li><NavLink to = "/" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkInactive}`}>Blog</NavLink></li>
                    <li><NavLink to = "/projects" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkInactive}`}>Projects</NavLink></li>
                    <li><NavLink to = "/about" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkInactive}`}>About</NavLink></li>
                    <li><NavLink to = "/newsLetter" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkInactive}`}>NewsLetter</NavLink></li>
                </ul>
                <div onClick={() => setMode(prev => !prev)} className="w-96 h-40 rounded-[20px] flex justify-center items-center gap-16 bg-myTextColor dark:bg-white hover:cursor-pointer transition-colors duration-200">
                    {mode ? (
                        null
                    ) : (
                        <FiSun className="text-2xl text-white" />
                    )}
                    <span className="w-24 h-24 bg-white dark:bg-myTextColor rounded-[50%]"></span>
                    {mode ? (
                        <IoMoonOutline   className="text-2xl text-white dark:text-myTextColor" />
                    ) : (
                        null
                    )}
                </div>
            </div>
            <div className="block md:hidden">
                <FaBars onClick={()=> setShow(!show)} className={`${show ? "hidden" : "block"} text-[24px] text-myTextColor dark:text-white`} />
                {
                    show ? 
                    (
                        <div className="relative transition-all duration-200">
                            <div className="flex flex-col items-center justify-center gap-20 w-screen h-screen bg-white dark:bg-myTextColor">
                                <h2 className="text-myTextColor dark:text-white text-[18px] lg:text-20 font-semibold leading-24 mb-34">Omar</h2>
                                <ul className="flex flex-col items-center gap-12">
                                    <li><NavLink to = "/" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkInactive}`}>Blog</NavLink></li>
                                    <li><NavLink to = "/projects" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkInactive}`}>Projects</NavLink></li>
                                    <li><NavLink to = "/about" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkInactive}`}>About</NavLink></li>
                                    <li><NavLink to = "/newsLetter" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkInactive}`}>NewsLetter</NavLink></li>
                                </ul>
                                <div onClick={() => setMode(prev => !prev)} className="w-96 h-40 rounded-[20px] flex justify-center items-center gap-16 bg-myTextColor dark:bg-white hover:cursor-pointer transition-colors duration-200">
                                    {mode ? (
                                        null
                                    ) : (
                                        <FiSun className="text-2xl text-white" />
                                    )}
                                    <span className="w-24 h-24 bg-white dark:bg-myTextColor rounded-[50%]"></span>
                                    {mode ? (
                                        <IoMoonOutline   className="text-2xl dark:text-myTextColor" />
                                    ) : (
                                        null
                                    )}
                                    
                                </div>
                            </div>
                            <IoClose onClick={()=> setShow(false)} className={`${mode ? "text-white" : "text-myTextColor"} absolute bottom-20 left-[50%] translate-x-[-50%] text-[32px] z-50`} />
                        </div>
                    ) : null
                }
            </div>
        </nav>
    )
}

export default NavBar