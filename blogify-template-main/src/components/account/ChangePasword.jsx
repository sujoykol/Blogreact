import React, { useState } from "react";
import Layout from "../common/Layout";
import Sidebar from "./Sidebar";

import API from "../../api/api";
import toast from "react-hot-toast";

const ChangePassword = () => {

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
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

        // Validation
        if (
            formData.newPassword !==
            formData.confirmPassword
        ) {
            return toast.error(
                "Passwords do not match"
            );
        }

        try {

            setLoading(true);

            const token = localStorage.getItem("token");

            const response = await API.post(
                "/change-password",
                {
                    currentPassword:
                        formData.currentPassword,

                    newPassword:
                        formData.newPassword,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            toast.success(response.data.message);

            // Clear Form
            setFormData({
                currentPassword: "",
                newPassword: "",
                confirmPassword: "",
            });

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Password update failed"
            );

        } finally {

            setLoading(false);
        }
    };

    return (
        <Layout>

            <div className="py-8">

                <div className="container mx-auto px-4 max-w-[1440px]">

                    <div className="flex flex-col md:flex-row gap-8">

                        {/* Sidebar */}
                        <Sidebar />

                        {/* Main Content */}
                        <main className="flex-1">

                            <div className="space-y-6">

                                <div className="bg-white shadow rounded-lg p-6">

                                    <h3 className="text-lg font-medium text-gray-900 mb-4">
                                        Change Password
                                    </h3>

                                    <form
                                        onSubmit={handleSubmit}
                                        className="space-y-4 max-w-md"
                                    >

                                        {/* Current Password */}
                                        <div>

                                            <label
                                                htmlFor="currentPassword"
                                                className="block text-sm font-medium text-gray-700 mb-1"
                                            >
                                                Current Password
                                            </label>

                                            <input
                                                id="currentPassword"
                                                name="currentPassword"
                                                type="password"
                                                required
                                                value={
                                                    formData.currentPassword
                                                }
                                                onChange={handleChange}
                                                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-sm shadow-sm placeholder-gray-400 focus:outline-none focus:border-primary-color focus:ring-1 focus:ring-primary-color"
                                                placeholder="Enter your current password"
                                            />

                                        </div>

                                        {/* New Password */}
                                        <div>

                                            <label
                                                htmlFor="newPassword"
                                                className="block text-sm font-medium text-gray-700 mb-1"
                                            >
                                                New Password
                                            </label>

                                            <input
                                                id="newPassword"
                                                name="newPassword"
                                                type="password"
                                                required
                                                minLength={8}
                                                value={
                                                    formData.newPassword
                                                }
                                                onChange={handleChange}
                                                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-sm shadow-sm placeholder-gray-400 focus:outline-none focus:border-primary-color focus:ring-1 focus:ring-primary-color"
                                                placeholder="Enter your new password"
                                            />

                                            <p className="mt-1 text-xs text-gray-500">
                                                Minimum 8 characters
                                            </p>

                                        </div>

                                        {/* Confirm Password */}
                                        <div>

                                            <label
                                                htmlFor="confirmPassword"
                                                className="block text-sm font-medium text-gray-700 mb-1"
                                            >
                                                Confirm New Password
                                            </label>

                                            <input
                                                id="confirmPassword"
                                                name="confirmPassword"
                                                type="password"
                                                required
                                                value={
                                                    formData.confirmPassword
                                                }
                                                onChange={handleChange}
                                                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-sm shadow-sm placeholder-gray-400 focus:outline-none focus:border-primary-color focus:ring-1 focus:ring-primary-color"
                                                placeholder="Confirm your new password"
                                            />

                                        </div>

                                        {/* Button */}
                                        <div className="pt-4">

                                            <button
                                                type="submit"
                                                disabled={loading}
                                                className="bg-primary-color text-white px-4 py-2 rounded-md hover:bg-secondary-color focus:outline-none focus:ring-2 focus:ring-primary-color focus:ring-offset-2"
                                            >
                                                {loading
                                                    ? "Updating..."
                                                    : "Update Password"}
                                            </button>

                                        </div>

                                    </form>

                                </div>

                            </div>

                        </main>

                    </div>

                </div>

            </div>

        </Layout>
    );
};

export default ChangePassword;