import React, { useContext, useState } from "react";
import { AuthContext } from "../Contexts/AuthProvider/AuthContext";
import userImg from "../assets/user.png";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet";

const Profile = () => {
  const { user, updateUserProfile } = useContext(AuthContext);

  const [name, setName] = useState(user?.displayName || "");
  const [photo, setPhoto] = useState(user?.photoURL || "");

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await updateUserProfile(name, photo);

      Swal.fire({
        icon: "success",
        title: "Profile Updated ",
        text: "Your name and photo have been updated successfully!",
        confirmButtonColor: "#6366F1",
      });
      setName("");
      setPhoto("")
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Update Failed ",
        text: error.message,
      });
    }
  };

  return (
    <div data-aos="fade-top" className=" my-[60px] flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-100 to-purple-100">
      <Helmet>
        <title>Profile | Toytopia</title>
      </Helmet>

      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md text-center space-y-4">
        <div className="flex justify-center">
          <img
            src={user?.photoURL || userImg}
            alt="Profile"
            className="w-28 h-28 rounded-full border-4 border-indigo-500 shadow-md"
          />
        </div>

        <h2 className="text-2xl font-bold text-gray-800">
          {user?.displayName || "Unknown User"}
        </h2>
        <p className="text-gray-600 font-medium">{user?.email}</p>

        <div className="bg-gray-100 rounded-lg p-4 mt-4 text-left">
          <p>
            <span className="font-semibold">Role:</span> Customer
          </p>
          <p><span className="font-semibold">Ordered Product</span> : 50+</p>
          <p><span className="font-semibold">Cart Item</span> : 10+</p>
        </div>

      
        <form onSubmit={handleUpdate} className="mt-6 space-y-4 text-left">
          <div>
            <label className="block font-semibold text-gray-700 mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-indigo-400"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">Photo URL</label>
            <input
              type="text"
              value={photo}
              onChange={(e) => setPhoto(e.target.value)}
              className="w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-indigo-400"
              placeholder="Enter new photo URL"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 py-2 rounded-md text-white font-semibold hover:scale-105 transition-transform duration-300"
          >
            Save Changes 
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
