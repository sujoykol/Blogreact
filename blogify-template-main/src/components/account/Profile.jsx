import React, { useState, useEffect } from "react";
import Layout from "../common/Layout";
import Sidebar from "./Sidebar";
import API from "../../api/api";
import toast from "react-hot-toast";
import { Cog6ToothIcon } from "@heroicons/react/24/outline";


const Profile = () => {
    const [profileImage, setProfileImage] = useState("");
    const [profile, setProfile] = useState({
        name: "",
        email: "",
        bio: "",
        address: "",
        phone: "",
    });

    const getProfile = async () => {
        try {

            const token = localStorage.getItem("token");

            const response = await API.get("/profile", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const user = response.data.user;

            setProfile({
                name: user.name || "",
                email: user.email || "",
                bio: user.bio || "",
                address: user.address || "",
                phone: user.phone || "",
            });
			
			setProfileImage(
    user.avatar
        ? `http://localhost:3000/uploads/${user.avatar}`
        : ""
);

        } catch (error) {

            console.log(error);

            toast.error(
                error.response?.data?.message ||
                "Failed to load profile"
            );
        }
    };
	
	const updateProfile = async (e) => {

    e.preventDefault();

    try {

        const token = localStorage.getItem("token");

        const response = await API.put(
            "/profile",
            {
                name: profile.name,
                bio: profile.bio,
                address: profile.address,
                phone: profile.phone,
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        toast.success(response.data.message);

    } catch (error) {

        toast.error(
            error.response?.data?.message ||
            "Failed to update profile"
        );
    }
};

const handleImageUpload = async (e) => {

    const file = e.target.files[0];

    if (!file) return;

    try {

        const token =
            localStorage.getItem("token");

        const formData = new FormData();

        formData.append(
            "avatar",
            file
        );

        const response = await API.post(
            "/profile/avatar",
            formData,
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`,
                    "Content-Type":
                        "multipart/form-data",
                },
            }
        );

        setProfileImage(
            response.data.avatar
        );

        toast.success(
            "Profile image updated"
        );

    } catch (error) {

        console.log(error);

        toast.error(
            "Image upload failed"
        );
    }
};

    useEffect(() => {
        getProfile();
    }, []);
   
    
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
                                        Profile Information
                                    </h3>
                                    <div className="flex flex-col md:flex-row gap-6">
                                        <div className="md:w-1/3">
											<div className="aspect-square w-full max-w-[200px] mx-auto relative">

												<img
													src={
														profileImage ||
														"https://res.cloudinary.com/dgcqtwfbj/image/upload/w_450/v1756797851/portrait-787522_1280_p6fluq.jpg"
													}
													alt="Profile"
													className="rounded-full w-full h-full object-cover"
												/>

												<input
													type="file"
													id="avatar"
													className="hidden"
													accept="image/*"
													onChange={handleImageUpload}
												/>

												<button
													type="button"
													onClick={() =>
														document
															.getElementById("avatar")
															.click()
													}
													className="absolute bottom-2 right-2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50"
												>
													<Cog6ToothIcon className="w-5 h-5 text-gray-600" />
												</button>

											</div>
										</div>
                                        <div className="md:w-2/3 space-y-4">
                                            <form onSubmit={updateProfile}>
                                                <div>
                                                    <label
                                                        htmlFor="fullName"
                                                        className="block text-sm font-medium text-gray-700 mb-1"
                                                    >
                                                        Full Name
                                                    </label>
                                                    <input
                                                        id="fullName"
                                                        name="fullName"
														 value={profile.name}
															onChange={(e) =>
																setProfile({
																	...profile,
																	name: e.target.value
																})
															}
                                                        type="text"
                                                        className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-sm shadow-sm placeholder-gray-400
                                                    focus:outline-none focus:border-primary-color focus:ring-1 focus:ring-primary-color"
                                                        placeholder="Enter your full name"
                                                    />
                                                </div>
                                                <div>
                                                    <label
                                                        htmlFor="email"
                                                        className="block text-sm font-medium text-gray-700 mb-1"
                                                    >
                                                        Email Address
                                                    </label>
                                                    <input
                                                        id="email"
                                                        name="email"
														value={profile.email}
                                                        readOnly
                                                        type="email"
                                                        className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-sm shadow-sm placeholder-gray-400
                                                    focus:outline-none focus:border-primary-color focus:ring-1 focus:ring-primary-color
                                                    disabled:bg-gray-50 disabled:text-gray-500"
                                                        placeholder="you@example.com"
                                                        
                                                    />
                                                    
                                                </div>
                                                <div>
                                                    <label
                                                        htmlFor="bio"
                                                        className="block text-sm font-medium text-gray-700 mb-1"
                                                    >
                                                        Bio
                                                    </label>
                                                   <textarea
														id="bio"
														name="bio"
														rows={3}
														value={profile.bio}
														onChange={(e) =>
															setProfile({
																...profile,
																bio: e.target.value,
															})
														}
														className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-sm shadow-sm placeholder-gray-400
														focus:outline-none focus:border-primary-color focus:ring-1 focus:ring-primary-color"
														placeholder="Write a few sentences about yourself"
													/>
                                                    <p className="mt-1 text-xs text-gray-500">
                                                        Brief description for
                                                        your profile
                                                    </p>
                                                </div>
                                                <div>
                                                    <label
                                                        htmlFor="location"
                                                        className="block text-sm font-medium text-gray-700 mb-1"
                                                    >
                                                        Location
                                                    </label>
                                                    <input
                                                        id="address"
                                                        name="address"
														value={profile.address}
                                                        type="text"
														onChange={(e) =>
															setProfile({
																...profile,
																address: e.target.value,
															})
														}
                                                        className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-sm shadow-sm placeholder-gray-400
                                                    focus:outline-none focus:border-primary-color focus:ring-1 focus:ring-primary-color"
                                                        placeholder="City, Country"
                                                    />
                                                </div>
												
												<div>
                                                    <label
                                                        htmlFor="Phone"
                                                        className="block text-sm font-medium text-gray-700 mb-1"
                                                    >
                                                        Phone
                                                    </label>
                                                    <input
                                                        
                                                        id="phone"
                                                        name="phone"
                                                        type="text"
														value={profile.phone}
														onChange={(e) =>
															setProfile({
																...profile,
																phone: e.target.value
															})
														}
                                                        className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-sm shadow-sm placeholder-gray-400
                                                    focus:outline-none focus:border-primary-color focus:ring-1 focus:ring-primary-color"
                                                        placeholder="Phone"
                                                    />
                                                </div>
                                                <div className="pt-4">
                                                    <button className="bg-primary-color text-white px-4 py-2 rounded-md hover:bg-secondary-color focus:outline-none focus:ring-2 focus:ring-primary-color focus:ring-offset-2">
                                                        Save Changes
                                                    </button>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white shadow rounded-lg p-6">
                                    <h3 className="text-lg font-medium text-gray-900 mb-4">
                                        Account Statistics
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <p className="text-sm text-gray-500">
                                                Total Posts
                                            </p>
                                            <p className="text-2xl font-semibold text-gray-900">
                                                24
                                            </p>
                                        </div>
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <p className="text-sm text-gray-500">
                                                Total Comments
                                            </p>
                                            <p className="text-2xl font-semibold text-gray-900">
                                                142
                                            </p>
                                        </div>
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <p className="text-sm text-gray-500">
                                                Joined
                                            </p>
                                            <p className="text-2xl font-semibold text-gray-900">
                                                5 Aug, 2025
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </main>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Profile;
