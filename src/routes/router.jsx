import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home/Home";
import Coverage from "../pages/Coverage/Coverage";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/Auth/Login/Login";
// import { register } from "swiper/element";
import PrivateRoute from '../routes/PrivateRoute';
import Rider from '../pages/Rider/Rider';
import Register from '../pages/Auth/Register/Register';
import SendParcel from "../pages/sendParcel/sendParcel";
import DashboardLayout from "../layouts/DashboardLayout";
import MyParcels from "../pages/Dashboard/MyParcels/MyParcels";
import Payment from "../pages/Dashboard/Payment/Payment";
import PaymentSuccess from "../pages/Dashboard/Payment/PaymentSuccess";
import PaymentCancelled from "../pages/Dashboard/Payment/PaymentCancelled";
import PaymentHistory from "../pages/Dashboard/PaymentHistory/PaymentHistory";
import ApprovedRiders from "../pages/Dashboard/ApprovedRiders/ApprovedRiders";
import UsersManagement from "../pages/Dashboard/UsersManagement/UserManagement";
import AdminRoute from "./AdminRoute";
import AssignedRiders from "../pages/Dashboard/AssignRiders/AssignedRiders";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: RootLayout,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: 'rider',
                element: <PrivateRoute><Rider></Rider></PrivateRoute>,
                loader: () => fetch('/serviceCenters.json').then(res => res.json())

            },
            {
                path: 'send-parcel',
                element: <PrivateRoute><SendParcel></SendParcel></PrivateRoute>,
                loader: () => fetch('/serviceCenters.json').then(res => res.json())
            },
            {
                path: 'coverage',
                Component: Coverage,
                loader: () => fetch('/serviceCenters.json').then(res => res.json())
            },
        ]
    },
    {
        path: "/",
        Component: AuthLayout,
        children: [
            {
                path: 'login',
                Component: Login
            },
            {
                path: 'register',
                Component: Register
            }
        ]

    },
    {
        path :'dashboard',
        element: <PrivateRoute><DashboardLayout></DashboardLayout></PrivateRoute>,
        children:[
            {
                path:'my-parcels',
                Component: MyParcels
            },
            {
                path: 'payment/:parcelId',
                Component: Payment
            } ,
           {                    
            path:'payment-history',
            Component: PaymentHistory

           },

           

            {
                path: 'payment-success',
                Component : PaymentSuccess
            },
            {
                path: 'payment-cancelled',
                Component: PaymentCancelled
            },
            {
                path: 'approve-riders',
               
                element : <AdminRoute><ApprovedRiders></ApprovedRiders></AdminRoute>
            },
             {
                path: 'assign-riders',
               
                element : <AdminRoute><AssignedRiders></AssignedRiders></AdminRoute>
            },
            {
                path: 'users-management',
                
                element: <AdminRoute><UsersManagement></UsersManagement></AdminRoute>
            }
        ]
    }
]);
