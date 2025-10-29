
import { Link, NavLink } from 'react-router';
import logo from "../../assets/logo.jpeg"
import { AuthContext } from '../../Contexts/AuthProvider/AuthContext';
import { useContext } from 'react';
import userImg from "../../assets/user.png"
import Swal from 'sweetalert2';

const Navber = () => {

  const {user, signOutUser} = useContext(AuthContext);
  const handleSignOut = (e)=>{
    e.preventDefault();
    signOutUser().then(
      Swal.fire({
                          title: `Log Out Successful, See you again`,
                          icon: 'success',
                          confirmButtonColor: '#6366F1', 
                        })
    ).catch(err =>{
      console.log(err);
      Swal.fire({
                            icon: 'error',
                            title: 'Oops...',
                            text: `${err.message}`,
                          });
                          return;
    })
  }


  const links = <>
     <NavLink to={'/'}>Home</NavLink>
     <NavLink to={'/toys'}>Available Toys</NavLink>
     <NavLink to={'/contact'}>Contact</NavLink>
     <NavLink to={'/profile'}>Profile </NavLink>
  </>

    return (
        <div className="navbar  bg-gradient-to-r from-pink-400 via-yellow-300 to-blue-400 shadow-sm px-2 md:px-10 lg:px-16 rounded-xl">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        {links}
      </ul>
    </div>
    <Link to={'/'} className='flex items-center gap-3'>
     <img className='w-10 h-10 rounded-lg' src={logo} alt="" />
     <p className='text-white font-bold md:text-xl'>TOY TOPIA</p>
    </Link>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1 flex md:gap-10">
            <NavLink className={({ isActive }) =>
              `relative px-3 py-2 text-black  font-semibold transition-colors duration-300
               ${isActive ? "text-blue-500 border-b-2 border-blue-500" : "text-black"}`
            } to={'/'}>Home</NavLink>
     <NavLink className={({ isActive }) =>
              `relative px-3 py-2 font-semibold transition-colors duration-300
               ${isActive ? "text-blue-500 font-bold border-b-2 border-blue-500" : "text-black"}`
            } to={'/toys'}>Available Toys</NavLink>
     <NavLink className={({ isActive }) =>
              `relative px-3 py-2 font-semibold transition-colors duration-300
               ${isActive ? "text-blue-500 font-bold border-b-2 border-blue-500" : "text-black"}`
            } to={'/contact'}>Contact</NavLink>
     <NavLink className={({ isActive }) =>
              `relative px-3 py-2 font-semibold transition-colors duration-300
               ${isActive ? "text-blue-500 font-bold border-b-2 border-blue-500" : "text-black"}`
            } to={'/profile'}>Profile </NavLink>
    </ul>
  </div>
 <div className="navbar-end">
  {
    user ? (
      <div className="flex items-center gap-4 relative group">
        <img 
          className="rounded-full w-12 h-12 border-2 border-blue-400 cursor-pointer transition-transform duration-300 group-hover:scale-105"
          src={user?.photoURL ? user.photoURL : userImg} 
          alt="User Profile"
        />

        <span className="absolute bottom-[-35px] left-1/2 -translate-x-1/2 bg-gray-800 text-white text-sm px-3 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
          {user?.displayName || "Unknown User"}
        </span>

        <Link 
          to={'/'} 
          onClick={handleSignOut} 
          className="btn px-5 py-2 font-semibold text-white bg-blue-400 rounded-lg shadow-md transition-transform duration-500 hover:bg-blue-500 hover:scale-105"
        >
          Log Out
        </Link>
      </div>
    ) : (
      <Link 
        to={'/login'} 
        className="btn px-5 py-2 font-semibold text-white bg-blue-400 rounded-lg shadow-md transition-transform duration-500 hover:bg-blue-500 hover:scale-105"
      >
        Log In
      </Link>
    )
  }
</div>

</div>
    );
};

export default Navber;