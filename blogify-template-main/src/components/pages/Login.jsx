import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../../api/api";
import toast from "react-hot-toast";

const Login = () => {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    // Handle Input Change
    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // Handle Submit
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const response = await API.post(
                "/login",
                formData
            );

            // Save Token
            localStorage.setItem(
                "token",
                response.data.token
            );

            // Save User
            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            toast.success(response.data.message);

            setTimeout(() => {
                navigate("/profile");
            }, 1500);

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Login failed"
            );

        } finally {

            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100">

            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

                <h2 className="text-2xl font-bold text-center mb-6">
                    Login
                </h2>

                <form
                    className="space-y-4"
                    onSubmit={handleSubmit}
                >

                    {/* Email */}
                    <div>

                        <label
                            className="block text-sm font-medium text-gray-600 mb-2"
                        >
                            Email
                        </label>

                        <input
                            name="email"
                            type="email"
                            placeholder="Enter Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="focus:outline-none w-full border border-gray-200 py-2 px-4 rounded-lg"
                        />
                    </div>

                    {/* Password */}
                    <div>

                        <label
                            className="block text-sm font-medium text-gray-600 mb-2"
                        >
                            Password
                        </label>

                        <input
                            name="password"
                            type="password"
                            placeholder="Enter Password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            className="focus:outline-none w-full border mt-1 border-gray-200 py-2 px-4 rounded-lg"
                        />
                    </div>

                    {/* Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="focus:outline-none w-full text-white bg-primary-color py-2 px-4 rounded-lg hover:bg-secondary-color transition"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                <p className="text-center text-md text-gray-600 mt-6">

                    Don't have an account?{" "}

                    <Link
                        to="/register"
                        className="text-md text-primary-color hover:underline font-medium"
                    >
                        Register
                    </Link>

                </p>

            </div>

        </div>
    );
};

export default Login;