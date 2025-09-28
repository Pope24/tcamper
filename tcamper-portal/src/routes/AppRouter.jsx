import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

import Login from "../pages/Login/Login";
import Signup from "../pages/Signup/Signup";
import ForgotPassword from "../pages/ForgotPassword/ForgotPassword";
import Homepage from "../pages/Homepage/Homepage";
import SeatSelection from "../pages/Booking/SeatSelection/SeatSelection";
import InfoForm from "../pages/Booking/InfoForm/InfoForm";
import CamperChoice from "../pages/Booking/CamperChoice/CamperChoice";
import CampRequest from "../pages/Booking/CampRequest/CampRequest";
import OtpVerification from "../pages/Booking/OtpVerification/OtpVerification";
import Payment from "../pages/Booking/Payment/Payment";
import Success from "../pages/Booking/Success/Success";
import BuyerProfile from "../pages/Account/Buyer/BuyerProfile";
import CamperProfile from "../pages/Account/Camper/CamperProfile";
import ConcertInfo from "../pages/Booking/ConcertInfo/ConcertInfo";
import OrderTracking from "../pages/Transaction/OrderTracking/OrderTracking";
import OrderNotification from "../pages/Transaction/OrderNotification/OrderNotification";
import Wallet from "../pages/Transaction/Wallet/Wallet";

const router = createBrowserRouter([
    {
        element: <MainLayout />,
        children: [
            { path: "/", element: <Homepage /> },

            // route động cho concert info
            { path: "/concerts/:id", element: <ConcertInfo /> },

            { path: "/booking/seat-selection/:id", element: <SeatSelection /> },
            { path: "/booking/info", element: <InfoForm /> },
            { path: "/booking/camper-choice", element: <CamperChoice /> },
            { path: "/booking/camp-request", element: <CampRequest /> },
            { path: "/booking/payment", element: <Payment /> },
            { path: "/booking/otp", element: <OtpVerification /> },
            { path: "/booking/success", element: <Success /> },
            { path: "/account/profile", element: <BuyerProfile /> },
            { path: "/camper/profile", element: <CamperProfile /> },
            { path: "/transaction/tracking/:id", element: <OrderTracking /> },
            { path: "/transaction/notifications", element: <OrderNotification /> },
            { path: "/transaction/wallet", element: <Wallet /> },
        ],
    },

    // các route không có Header/Footer
    { path: "/login", element: <Login /> },
    { path: "/signup", element: <Signup /> },
    { path: "/forgot-password", element: <ForgotPassword /> },
]);

export default router;
