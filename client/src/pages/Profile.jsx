import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        } else {
            navigate("/login");
        }
    }, [navigate]);

    if (!user) return <div className="p-6">Loading...</div>;

    return (
        <div className="p-6 max-w-md mx-auto bg-white rounded-xl shadow-md space-y-4 mt-10">
            <h1 className="text-2xl font-bold text-center text-gray-800">User Profile</h1>
            <div className="space-y-2">
                <div className="flex justify-between border-b pb-2">
                    <span className="font-semibold text-gray-600">Name:</span>
                    <span className="text-gray-800">{user.name}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                    <span className="font-semibold text-gray-600">Email:</span>
                    <span className="text-gray-800">{user.email}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                    <span className="font-semibold text-gray-600">Role:</span>
                    <span className="text-gray-800 capitalize">{user.role}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                    <span className="font-semibold text-gray-600">User ID:</span>
                    <span className="text-gray-500 text-sm">{user.id}</span>
                </div>
            </div>
            <button
                onClick={() => navigate(-1)}
                className="w-full bg-orange-600 text-white py-2 rounded-lg hover:bg-orange-700 transition"
            >
                Go Back
            </button>
        </div>
    );
}
