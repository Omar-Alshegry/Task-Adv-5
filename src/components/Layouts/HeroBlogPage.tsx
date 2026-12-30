
interface hero{
    title : string
    title2? : string
}

const HeroBlogPage = ({title ,title2} : hero) => {
    return (
        <div className="pt-[26vh] h-screen"> 
            <div className="bg-gray-500 w-screen lg:w-full h-2 mb-32"></div>
            <h1 className="w-full flex justify-between items-center gap-32 text-[17vw] lg:text-[15vw] 2xl:text-[17vw] font-normal xl:font-bold text-myTextColor dark:text-white px-20 lg:px-0">
                {title2} <span>{title}</span>
            </h1>
            <div className="bg-gray-500 w-screen lg:w-full h-2 mt-32"></div>
        </div>
    )
}

export default HeroBlogPage