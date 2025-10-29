import React, { useContext, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { AuthContext } from "../../Contexts/AuthProvider/AuthContext";
import Swal from "sweetalert2";
import { FcGoogle } from "react-icons/fc";
import { Helmet } from "react-helmet";
import { FaEye } from "react-icons/fa";
import { LuEyeClosed } from "react-icons/lu";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [tc, setTc] = useState(false);

  const { signInUser, signInWithGoogle } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      Swal.fire({ icon: "error", title: "Please enter your email" });
      return;
    }

    if (!tc) {
      Swal.fire({
        icon: "error",
        title: "You must agree to the Terms & Conditions ⚠️",
      });
      return;
    }

    const password = e.target.password.value;

    signInUser(email, password)
      .then(() => {
        Swal.fire({
          title: `Login Successful 🎉`,
          text: `Welcome back, we'll contact you soon at ${email}`,
          icon: "success",
          confirmButtonColor: "#6366F1",
        });
        navigate(location.state?.from?.pathname || "/");
      })
      .catch((err) => {
        Swal.fire({ icon: "error", title: "Oops...", text: err.message });
      });

    setTc(false);
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithGoogle();
      Swal.fire({
        icon: "success",
        title: `Welcome ${result.user.displayName}! 😎`,
        text: "You are now logged in with Google.",
        confirmButtonColor: "#6366F1",
      });
      navigate(location.state?.from?.pathname || "/");
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Google Sign-In Failed!",
        text: error.message,
      });
    }
  };

  return (
    <>
      <Helmet>
        <title>Login | Toytopia</title>
      </Helmet>

      <div className="rounded-xl md:h-[800px] h-[600px] my-[50px] flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-4">
        <div className="bg-white/20 backdrop-blur-md p-8 rounded-2xl shadow-lg w-full max-w-md text-white">
          <h2 className="text-3xl font-bold text-center mb-6">🧸 Login Now</h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block mb-1 text-sm font-medium">Email Address</label>
              <input
                name="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 rounded-md bg-white/30 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-pink-300"
              />
            </div>

            <div className="relative">
              <label className="block mb-1 text-sm font-medium">Password</label>
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="w-full px-4 py-2 rounded-md bg-white/30 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-pink-300"
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-9 text-xl text-white cursor-pointer"
              >
                {showPassword ? <FaEye /> : <LuEyeClosed />}
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={tc}
                onChange={(e) => setTc(e.target.checked)}
                className="w-4 h-4 text-pink-400 rounded focus:ring-pink-300"
              />
              <label className="text-sm text-white/90">
                I agree to the{" "}
                <a href="#" className="underline hover:text-pink-200">
                  Terms & Conditions
                </a>
              </label>
            </div>

            <div className="space-y-2">
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 py-2 cursor-pointer rounded-md text-white font-semibold hover:scale-105 transition-transform duration-300 shadow-md"
              >
                Log In 🚀
              </button>

              <Link
                to="/forget-password"
                state={{ email }}
                className="underline"
              >
                Forget password ?
              </Link>
            </div>

            <div className="flex items-center w-full gap-2">
              <span className="flex-grow h-px bg-white"></span>
              <span className="text-white font-semibold text-sm">OR</span>
              <span className="flex-grow h-px bg-white"></span>
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              className="btn flex gap-2 font-bold w-full"
            >
              <FcGoogle size={25} /> Continue with Google
            </button>

            <p>
              Not have any account ?{" "}
              <Link
                className="text-blue-400 font-semibold hover:text-blue-600 cursor-pointer"
                to={"/register"}
              >
                Register Now
              </Link>
            </p>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
