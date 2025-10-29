import { createBrowserRouter } from "react-router";
import Errorpage from "../components/MainLayout/Errorpage";
import HomeLayout from "../Layout/HomeLayout";
import Home from "../Pages/Home page section/Home";
import Toys from "../Pages/Toys";
import Contact from "../Pages/Contact";
import Profile from "../Pages/Profile";
import ViewDetails from "../Pages/Home page section/ViewDetails/ViewDetails";
import Login from "../Pages/Login/Login";
import Register from "../Pages/Login/Register/Register";
import PrivateRouter from "../Layout/PrivateRouter";
import ForgetPassword from "../Pages/Forget Password/ForgetPass";

export const router = createBrowserRouter([
    {
        path:'/',
        errorElement:<Errorpage></Errorpage>,
        element:<HomeLayout></HomeLayout>,
        children:[
              {
                path:'/',
                index:true,
                element:<Home></Home>,
              },
              {
                path:'/toys',
                element:<Toys></Toys>
              },
              {
                path:"/contact",
                element:<Contact></Contact>
              },
              {
                path:'/profile',
                element: <PrivateRouter>
                  <Profile></Profile>
                </PrivateRouter>
              },
              {
                path:'/view/:id',
                element:<PrivateRouter>
                  <ViewDetails></ViewDetails>
                </PrivateRouter>,
              },
              {
                path:'/register',
                element:<Register></Register>
              },
              {
                path:'/login',
                element:<Login></Login>
              },
              {
                path:"/forget-password",
                element:<ForgetPassword></ForgetPassword>
              }

        ]
        
    }
])