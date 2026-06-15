import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./components/pages/Login";
import Register from "./components/pages/Register";
import Home from "./components/pages/Home";
import Blog from "./components/pages/Blog";
import Detail from "./components/pages/Detail";
import Profile from "./components/account/Profile";
import MyBlogs from "./components/account/MyBlogs";
import ChangePasword from "./components/account/ChangePasword";
import FavBlog from "./components/account/FavBlog";
import ProtectedRoute from "./components/ProtectedRoute";

const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
				 <Route
                    path="/profile"
                    element={
                        <ProtectedRoute>
                            <Profile />
                        </ProtectedRoute>
                    }
                />
				 <Route
                    path="/change-password"
                      element={
                        <ProtectedRoute>
                            <ChangePasword />
                        </ProtectedRoute>
                    }
                />
				
                <Route path="/blogs" element={<Blog />} />
                <Route path="/my-blogs" element={<MyBlogs />} />
                <Route path="/category/:slug" element={<Blog />}/>          
                <Route path="/saved-blogs" element={<FavBlog />} />
                <Route path="/blog/:slug" element={<Detail />} />
            </Routes>
        </BrowserRouter>
    );
};

export default App;
