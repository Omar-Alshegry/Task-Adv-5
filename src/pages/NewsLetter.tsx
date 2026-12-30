import { useSelector } from "react-redux";
import Newsletter from "./../components/UI/Newsletter"
import type { RootStyle } from "../redux/store";
import type { blogItem } from "../redux/slices/blogSlice";
import BlogCards from "../components/UI/BlogCards";
import { useNavigate } from "react-router-dom";

const NewsLetter = () => {
    const blogs = useSelector((state: RootStyle) => state.blogs.blogs);
    const newBlogs : blogItem[]= blogs.slice(0,3)
    const navigate = useNavigate()
    return (
        <div className="container px-12 lg:px-4 sm:mx-auto pt-120 lg:pt-150">
            <Newsletter />
            <div className="mt-80">
                <h2 onClick={()=>navigate("/")} className="font-semibold text-[24px] text-myTextColor dark:text-white mb-24 cursor-pointer">All blog posts</h2>
                <div className="flex gap-16 flex-wrap justify-between items-center">
                    {
                        newBlogs.map(blog => {
                            return(
                                <div key={blog.id} className="">
                                    <BlogCards
                                        id={blog.id}
                                        img={blog.img}
                                        day={blog.day}
                                        postDate={blog.postDate}
                                        title={blog.title}
                                        desc={`${blog.desc.slice(0, 60)}...`}
                                        categories={blog.categories}
                                    />
                                </div>
                            )
                        })
                    }
                </div>
            </div>
            <div className="mt-32 mb-16 text-myTextColor dark:text-white flex flex-col sm:flex-row gap-16">
                <p className="order-5 sm:order-0">© 2023</p> 
                <p>Twitter</p> 
                <p>LinkedIn</p> 
                <p>Email</p> 
                <p>RSS feed</p> 
                <p>Add to Feedly</p>
            </div>
        </div>
    )
}

export default NewsLetter