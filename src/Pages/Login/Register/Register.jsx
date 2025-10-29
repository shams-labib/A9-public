import React, { useContext, useState } from "react";
import { Link,  useNavigate } from "react-router";
import { AuthContext } from "../../../Contexts/AuthProvider/AuthContext";
import Swal from "sweetalert2";
import { FcGoogle } from "react-icons/fc";
import { Helmet } from "react-helmet";
import { FaEye } from "react-icons/fa";
import { LuEyeClosed } from "react-icons/lu";

const Register = () => {
    const [showPassword, setShowPassword] = useState(false);
    
    const {createUser, signInWithGoogle, updateUserProfile, signOutUser} = useContext(AuthContext);
  const [tc, setTc] = useState(false);
  const navigate = useNavigate()

  const handleRegister =  (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const photo = e.target.photo.value;
    const password = e.target.password.value;

    
    if (!name || !email) {
      Swal.fire({
        icon:'error',
        title:"Please fill out all fields"
      })
      return;
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
    if(!passwordRegex.test(password)){
       Swal.fire({
    icon: "error",
    title: "Invalid Password!",
    text: "Password must contain at least one uppercase, one lowercase, and be at least 6 characters long."
  });
  return;
    }

    if (!tc) {
      Swal.fire({
        icon:'error',
        title:"You must agree to the Terms & Conditions ⚠️"
      });
      return;
    }

     
    createUser(email, password)
  .then((result) => {
    return updateUserProfile(name, photo)
      .then(async () => {
        Swal.fire({
          title: `Account Registered 🎉`,
          text: `Welcome ${name}! We'll contact you soon at ${email}`,
          icon: "success",
          confirmButtonColor: "#6366F1",
        });
        console.log(result.user);
         if (typeof signOutUser === 'function') {
            await signOutUser();
          } 
        navigate('/login')
      })
      .catch((err) => {
        Swal.fire({
          icon: "error",
          title: "Profile Update Failed",
          text: err.message,
        });
      });
  })
  .catch((err) => {
    console.log(err);
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: err.message,
    });
  });


    console.log(email, password, photo, name)

    setTc(false);
  };

  const handleGoogleLogin = async () => {
  try {
    const result = await signInWithGoogle();
    Swal.fire({
      icon: 'success',
      title: `Welcome ${result.user.displayName}! `,
      text: 'You are now logged in with Google.',
      confirmButtonColor: '#6366F1',
    });
    navigate(location.state?.from?.pathname || "/");
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'Google Sign-In Failed!',
      text: error.message,
    });
  }
};


  return (
    <>
    <Helmet>
      <title>Register | Toytopia</title>
    </Helmet>
    
    <div className=" rounded-xl md:h-[800px] h-[750px] my-[50px] flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-4">
      <div className="bg-white/20 backdrop-blur-md p-8 rounded-2xl shadow-lg w-full max-w-md text-white">
        <h2 className="text-3xl font-bold text-center mb-6">🧸 Register</h2>

        <form data-aos="fade-right" onSubmit={handleRegister} className="space-y-5">
       
          <div>
            <label className="block mb-1 text-sm font-medium">Full Name</label>
            <input
              name="name"
              type="text"
              placeholder="Enter your name"
              className="w-full px-4 py-2 rounded-md bg-white/30 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-pink-300"
            />
          </div>
          <div>
            <label className="block mb-1 text-sm font-medium">Photo URL</label>
            <input
              name="photo"
              type="text"
              placeholder="PhotoURL"
              className="w-full px-4 py-2 rounded-md bg-white/30 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-pink-300"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium">Email Address</label>
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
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
                 className="absolute right-3 top-9 text-xl text-white  cursor-pointer"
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


          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 py-2 rounded-md text-white font-semibold hover:scale-105 transition-transform duration-300 shadow-md cursor-pointer"
          >
            Register 🚀
          </button>
          <div className="flex items-center w-full gap-2">
    <span className="flex-grow h-px bg-white"></span>
    <span className="text-white font-semibold text-sm">OR</span>
    <span className="flex-grow h-px bg-white"></span>
  </div>

          <button type="button" onClick={handleGoogleLogin} className="btn flex gap-2 font-bold w-full"> <FcGoogle size={25} /> Continue with Google</button>

          <p>Already have an account ? <Link className="text-blue-400 font-semibold hover:text-blue-600"  to={'/login'}>Login Now</Link></p>
        </form>
      </div>
    </div>
    </>
  );
};

export default Register;
