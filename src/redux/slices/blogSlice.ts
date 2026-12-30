import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import Blogs from "./../../Blogs.json";

export interface blogSection {
    img: string;
    subTitle: string;
    description: string[];
}

export interface blogItem {
    id: number;
    img: string;
    day: string;
    postDate: string;
    title: string;
    desc: string;
    categories: string[];
    section?: blogSection[];
}

interface blogState {
    blogs: blogItem[];
    blogById: blogItem | undefined;
    currentPage: number;
    itemsPerPage: number;
}

const initialState: blogState = {
    blogs: Blogs,
    blogById: undefined,
    currentPage: 1,
    itemsPerPage: 6,
};

const blogSlice = createSlice({
    name: "blogs",
    initialState,
    reducers: {
        showBlog: (state, action: PayloadAction<number>) => {
            state.blogById = state.blogs.find((blog) => blog.id === action.payload);
        },
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.currentPage = action.payload;
        },
        nextPage: (state) => {
            const totalPages = Math.ceil(state.blogs.length / state.itemsPerPage);
            state.currentPage = Math.min(state.currentPage + 1, totalPages);
        },
        prevPage: (state) => {
            state.currentPage = Math.max(state.currentPage - 1, 1);
        },
        setItemsPerPage: (state, action: PayloadAction<number>) => {
            state.itemsPerPage = action.payload;
            const totalPages = Math.ceil(state.blogs.length / action.payload);
            if (state.currentPage > totalPages) {
                state.currentPage = totalPages || 1;
            }
        },
    },
});

export const {showBlog, setCurrentPage, nextPage, prevPage, setItemsPerPage} = blogSlice.actions;

export default blogSlice.reducer;