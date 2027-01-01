import { useEffect, useRef, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import HeroBlogPage from "../components/Layouts/HeroBlogPage";
import BlogCards from "../components/UI/BlogCards";
import type { RootStyle } from "../redux/store";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import type { blogItem } from "../redux/slices/blogSlice";
import { setCurrentPage, setItemsPerPage } from "../redux/slices/blogSlice";

const BlogPages = () => {
    const dispatch = useDispatch();

    const blogs = useSelector((state: RootStyle) => state.blogs.blogs);
    const currentPage = useSelector((state: RootStyle) => state.blogs.currentPage);
    const itemsPerPage = useSelector((state: RootStyle) => state.blogs.itemsPerPage);

    const recentBlogs: blogItem[] = blogs.slice(-4);
    const [isMd, setIsMd] = useState(window.innerWidth >= 768);

    const headingPagination = useRef(null)
    const scrollToTitle = () => {
        headingPagination.current.scrollIntoView({
            behavior : "smooth",
        })
    }

    useEffect(() => {
        const onResize = () => setIsMd(window.innerWidth >= 768);
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    useEffect(() => {
        const handleResize = () => {
            const w = window.innerWidth;
            let perPage = 6;
            if (w < 576) perPage = 6;
            else if (w < 768) perPage = 6;
            else if (w < 992) perPage = 6;
            else perPage = 6;
            dispatch(setItemsPerPage(perPage));
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [dispatch]);

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentBlogs = blogs.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(blogs.length / itemsPerPage);

    const getPaginationItems = () => {
        const pages: (number | string)[] = [];
        if (totalPages <= 7) {
            for (let i = 1; i <= totalPages; i++) pages.push(i);
        } else {
            pages.push(1);
            if (currentPage > 3) pages.push("ellipsis-start");
            const start = Math.max(2, currentPage - 1);
            const end = Math.min(totalPages - 1, currentPage + 1);
            for (let i = start; i <= end; i++) pages.push(i);
            if (currentPage < totalPages - 2) pages.push("ellipsis-end");
            pages.push(totalPages);
        }
        return pages;
    };

    return (
        <div className="mt-2">
            <div className="hero mt-4">
                <HeroBlogPage title="BLOG" title2="THE" />
            </div>

            <main>
                <section className="container mx-auto px-12 lg:px-4 mb-60">
                    <h2 className="font-semibold text-[24px] text-myTextColor dark:text-white mb-24">
                        Recently blog posts
                    </h2>
                    <div className="flex flex-col gap-16">
                        <div className="flex flex-col lg:flex-row gap-16">
                            <div className="lg:w-[45%]">
                                <BlogCards
                                    id={recentBlogs[3].id}
                                    img={recentBlogs[3].img}
                                    day={recentBlogs[3].day}
                                    postDate={recentBlogs[3].postDate}
                                    title={recentBlogs[3].title}
                                    desc={`${recentBlogs[3].desc.slice(0, 80)}...`}
                                    categories={recentBlogs[3].categories}
                                />
                            </div>
                            <div className="flex flex-col gap-16 lg:w-[55%]">
                                <BlogCards
                                    id={recentBlogs[2].id}
                                    img={recentBlogs[2].img}
                                    day={recentBlogs[2].day}
                                    postDate={recentBlogs[2].postDate}
                                    title={recentBlogs[2].title}
                                    desc={`${recentBlogs[2].desc.slice(0, 40)}...`}
                                    categories={recentBlogs[2].categories}
                                    dir={isMd ? "row" : "vertical"}
                                />
                                <BlogCards
                                    id={recentBlogs[1].id}
                                    img={recentBlogs[1].img}
                                    day={recentBlogs[1].day}
                                    postDate={recentBlogs[1].postDate}
                                    title={recentBlogs[1].title}
                                    desc={`${recentBlogs[1].desc.slice(0, 40)}...`}
                                    categories={recentBlogs[1].categories}
                                    dir={isMd ? "row" : "vertical"}
                                />
                            </div>
                        </div>
                        <BlogCards
                            id={recentBlogs[0].id}
                            img={recentBlogs[0].img}
                            day={recentBlogs[0].day}
                            postDate={recentBlogs[0].postDate}
                            title={recentBlogs[0].title}
                            desc={recentBlogs[0].desc}
                            categories={recentBlogs[0].categories}
                        />
                    </div>
                </section>

                <section className="container mx-auto px-12 lg:px-4 py-6 flex flex-col gap-4">
                    <h2 ref={headingPagination} className="font-semibold text-[24px] text-myTextColor dark:text-white mb-24">
                        All blog posts
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-32 auto-rows-fr">
                        {currentBlogs.map((blog) => (
                            <div key={blog.id} className="flex h-full w-full">
                                <BlogCards
                                    id={blog.id}
                                    img={blog.img}
                                    day={blog.day}
                                    postDate={blog.postDate}
                                    title={blog.title}
                                    desc={`${blog.desc.slice(0, 80)}...`}
                                    categories={blog.categories}
                                />
                            </div>
                        ))}
                        {currentBlogs.length === 0 && (
                            <p className="col-span-full text-center text-gray-500 py-8">
                                No blogs found.
                            </p>
                        )}
                    </div>
                    <div className="bg-gray-600 h-1 mt-32"></div>
                    {totalPages > 1 && (
                        <nav className="flex items-center justify-between gap-2 mt-20 px-2 w-full">
                            <button
                                onClick={() => {
                                    dispatch(setCurrentPage(Math.max(currentPage - 1, 1)))
                                    scrollToTitle()
                                }}
                                disabled={currentPage === 1}
                                aria-label="Previous page"
                                className="flex items-center gap-8 px-4 h-9 rounded-full text-gray-600 dark:text-white text-sm disabled:opacity-40 disabled:cursor-not-allowed shrink-0 cursor-pointer"
                            >
                                <FaArrowLeft className="text-xs" />
                                <span className="hidden sm:inline">Previous</span>
                            </button>
                            <div className="flex flex-wrap justify-center items-center gap-2 mx-auto">
                                {getPaginationItems().map((page, i) => {
                                    if (typeof page === "string") {
                                        return (
                                            <span
                                                key={page}
                                                className="w-9 h-9 flex items-center justify-center text-gray-400 select-none"
                                            >
                                                …
                                            </span>
                                        );
                                    }
                                    return (
                                        <button
                                            key={i}
                                            onClick={() => {
                                                dispatch(setCurrentPage(page))
                                                scrollToTitle()
                                            }}
                                            className={`w-40 h-40 rounded-sm flex items-center justify-center text-sm transition cursor-pointer ${
                                                page === currentPage
                                                    ? "bg-fuchsia-50 text-myDateColor dark:text-myTextColor font-semibold shadow"
                                                    : "text-gray-700 dark:hover:text-myTextColor dark:text-white hover:bg-gray-100"
                                            }`}
                                        >
                                            {page}
                                        </button>
                                    );
                                })}
                            </div>
                            <button
                                onClick={() =>{
                                    dispatch(setCurrentPage(Math.min(currentPage + 1, totalPages)))
                                    scrollToTitle()
                                }
                                }
                                disabled={currentPage === totalPages || totalPages === 0}
                                aria-label="Next page"
                                className="flex items-center gap-8 px-4 h-9 text-gray-600 dark:text-white text-sm disabled:opacity-40 disabled:cursor-not-allowed transition shrink-0 cursor-pointer"
                            >
                                <span className="hidden sm:inline">Next</span>
                                <FaArrowRight className="text-xs" />
                            </button>
                        </nav>
                    )}
                    <div className="mt-12 text-myTextColor dark:text-white flex flex-col sm:flex-row gap-16">
                        <p className="order-5 sm:order-0">© 2023</p>
                        <p>Twitter</p>
                        <p>LinkedIn</p>
                        <p>Email</p>
                        <p>RSS feed</p>
                        <p>Add to Feedly</p>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default BlogPages;