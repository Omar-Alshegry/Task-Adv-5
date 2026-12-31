import { MdOutlineArrowOutward } from "react-icons/md"
import { useNavigate } from "react-router-dom"


interface blogCard {
    id : number
    img : string
    day : string
    postDate : string
    title : string
    desc : string
    categories : string[]
    dir ?: string
}

const BlogCards = ({id ,img , day , postDate , title , desc , categories , dir="vertical" } : blogCard) => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/blog/${id}`);
    };
    const categoryColors = [
    "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
    "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
    "bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300",
    "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
    "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
    "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300",
    "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
    "bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-300",
    ];
    const shadowClasses =
        "rounded-2xl p-4 " +
        "shadow-md shadow-gray-200/60 hover:shadow-xl hover:shadow-gray-300/60 " +
        "dark:shadow-lg dark:shadow-black/40 dark:hover:shadow-2xl dark:hover:shadow-black/60 " +
        "transition-shadow duration-300";
    if (dir === "vertical") {
        return (
            <div onClick={handleClick} className={`w-full h-full flex flex-col justify-between gap-32 cursor-pointer ${shadowClasses}`}>
                <img src={img} alt="blog" className="w-full max-h-350"/>
                <div className="mb-24">
                    <div className="flex items-center gap-4 font-semibold text-[14px] text-myDateColor">{day} <div className="w-4 h-4 bg-myDateColor rounded-[50%]"></div> {postDate}</div>
                    <div className="my-12 flex justify-between">
                        <h2 className="font-semibold text-[24px] text-myTextColor dark:text-white">{title}</h2>
                        <MdOutlineArrowOutward className="text-[24px] text-myTextColor dark:text-white pe-4 pt-9" />
                    </div>
                    <p className="text-[16px] font-normal text-mydesccColor">{desc}</p>
                </div>
                <div>
                    <div className="flex items-center gap-8 mb-8">
                        {categories.map((cate, index) => (
                            <div
                                key={index}
                                className={`py-2 px-10 rounded-2xl font-medium text-[14px] ${categoryColors[index % categoryColors.length]}`}
                            >
                                {cate}
                            </div>
                        ))}
                    </div>
                </div>
                
            </div>
        )
    }else {
        return (
            <div onClick={handleClick} className={`w-full h-full flex justify-between gap-32 cursor-pointer ${shadowClasses}`}>
                <img src={img} alt="blog" className="w-[60%] max-h-300"/>
                <div className="flex flex-col justify-between">
                    <div className="mb-24">
                        <div className="flex items-center gap-4 font-semibold text-[14px] text-myDateColor">{day} <div className="w-4 h-4 bg-myDateColor rounded-[50%]"></div> {postDate}</div>
                        <div className="my-12 flex justify-between">
                            <h2 className="font-semibold text-[24px] text-myTextColor dark:text-white">{title}</h2>
                            <MdOutlineArrowOutward className="text-[24px] text-myTextColor dark:text-white pe-4 pt-9" />
                        </div>
                        <p className="text-[16px] font-normal text-mydesccColor">{desc}</p>
                    </div>
                    <div>
                        <div className="flex items-center gap-8 mb-8">
                            {categories.map((cate, index) => (
                                <div
                                    key={index}
                                    className={`py-2 px-10 rounded-2xl font-medium text-[14px] ${categoryColors[index % categoryColors.length]}`}
                                >
                                    {cate}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        )
    }
    
}

export default BlogCards