import { useSelector, useDispatch } from "react-redux";
import type { RootStyle } from "../redux/store";
import { showBlog, type blogItem } from "../redux/slices/blogSlice";
import BlogCards from "../components/UI/BlogCards";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import Newsletter from "../components/UI/Newsletter";

const BlogPage = () => {
    const { id } = useParams();
    const dispatch = useDispatch();

    const selectedBlog = useSelector((state: RootStyle) => state.blogs.blogById);
    const blogs = useSelector((state: RootStyle) => state.blogs.blogs);
    const recentBlogs: blogItem[] = blogs.slice(-9);
    console.log(selectedBlog)
    useEffect(() => {
        if (id) {
            dispatch(showBlog(Number(id)));
        }
    }, [id, dispatch]);
    if (!selectedBlog || selectedBlog.id === 0) {
        return <p className="text-center py-10">Blog not found</p>;
    }

    return (
        <div>
            <main className="container mx-auto flex flex-col md:flex-row gap-32 pt-120 lg:pt-150">
                <section className="px-12 lg:px-4 mb-60 md:w-[30%] flex flex-col gap-32 order-1 md:order-0">
                    <h2 className="font-semibold text-[24px] text-myTextColor dark:text-white mb-24">
                        Recent blog Posts
                    </h2>
                    {recentBlogs.map((blog) => (
                        <div key={blog.id} className="h-440">
                            <BlogCards
                            
                            id={blog.id}
                            img={blog.img}
                            day={blog.day}
                            postDate={blog.postDate}
                            title={blog.title}
                            desc={`${blog.desc.slice(0, 40)}...`}
                            categories={blog.categories}
                        />
                        </div>
                    ))}
                </section>

                <section className="px-12 lg:px-4 mb-60 md:w-[70%] flex flex-col gap-32">
                    <div className="flex items-center gap-4 font-semibold text-[14px] text-myDateColor">{selectedBlog.day} <div className="w-4 h-4 bg-myDateColor rounded-[50%]"></div> {selectedBlog.postDate}</div>
                    <h1 className="text-myTextColor dark:text-white text-[20px] md:text-[26px] lg:text-[36px] font-bold">{selectedBlog.title}</h1>
                    <img src={selectedBlog.img} alt="image" />
                    <p className="font-normal text-[16px] text-gray-500 dark:text-mydesccColor">{selectedBlog.desc}</p>
                    
                    {
                        selectedBlog.section?.map((sec , index) => {
                            return(
                                <div key={index} className="flex flex-col gap-16">
                                    <img src={sec.img} alt="img" />
                                    <p className="text-center font-normal text-[16px] text-gray-500 dark:text-mydesccColor">{sec.subTitle}</p>
                                    <div className="flex flex-col gap-12">
                                        {
                                            sec.description.map((descc , index) => {
                                                return (
                                                        <p key={index} className="font-normal text-[16px] text-gray-500 dark:text-mydesccColor">{descc}</p>
                                                )
                                            })
                                        }
                                    </div>
                                    
                                </div>
                            )
                        })
                    }

                    <div className="flex items-center gap-8">
                        {
                            selectedBlog.categories.map((cate , index) => {
                                return(
                                    <div key={index} className="py-2 px-10 rounded-2xl font-medium text-[14px] bg-fuchsia-100 dark:bg-blue-100 text-fuchsia-800">{cate}</div>
                                )
                            } )
                        }
                    </div>
                </section>
            </main>
            <Newsletter />
            <div className="container mx-auto px-12 lg:px-4 mt-12 text-myTextColor dark:text-white flex flex-col sm:flex-row gap-16">
                <p className="order-5 sm:order-0">© 2023</p>
                <p>Twitter</p> 
                <p>LinkedIn</p> 
                <p>Email</p> 
                <p>RSS feed</p> 
                <p>Add to Feedly</p>
            </div>
        </div>
    );
};

export default BlogPage;