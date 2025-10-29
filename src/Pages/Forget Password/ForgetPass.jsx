import React, { useContext, useState } from "react";
import { useLocation } from "react-router";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet";
import { AuthContext } from "../../Contexts/AuthProvider/AuthContext";

const ForgetPassword = () => {

    const {resetPassword} = useContext(AuthContext)

  const location = useLocation();
  const passedEmail = location.state?.email || "";
  const [email, setEmail] = useState(passedEmail);

  const handleReset = (e) => {
    e.preventDefault();

    if (!email) {
      Swal.fire({ icon: "error", title: "Please enter your email!" });
      return;
    }

    resetPassword(email).then(res =>{
        console.log(res)
        Swal.fire({
      icon: "success",
      title: "Reset Email Sent!",
      text: `Check your email (${email}) to reset your password.`,
      confirmButtonColor: "#6366F1",
    });
    }).catch(error=>{
         Swal.fire({
      icon: "error",
      title: "Error",
      text: error.message,
    });
    })

    Swal.fire({
      icon: "success",
      title: "Reset Link Sent!",
      text: "Click OK to open your Gmail and check your inbox.",
      confirmButtonColor: "#6366F1",
    }).then(() => {
      window.open("https://mail.google.com/mail/u/0/#inbox");
    });
  };

  return (
    <div data-aos="fade-up" className=" my-[60px] rounded-lg flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500 p-4">
      <Helmet>
        <title>Forget Password | Toytopia</title>
      </Helmet>

      <div className="bg-white/20 backdrop-blur-md p-8 rounded-2xl shadow-lg text-white">
        <h2 className="text-3xl font-bold text-center mb-6"> Reset your password </h2>

        <form onSubmit={handleReset} className="space-y-5">
          <div>
            <label className="block mb-1 text-sm font-medium">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 rounded-md bg-white/30 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-pink-300"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 py-2 rounded-md text-white font-semibold hover:scale-105 transition-transform duration-300 shadow-md"
          >
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgetPassword;
