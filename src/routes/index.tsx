import { createBrowserRouter } from "react-router-dom";
import Landing from "@/pages/Landing";
import Login from "@/pages/Login";
import VolunteerDashboard from "@/pages/VolunteerDashboard";
import AppointmentDetails from "@/pages/AppointmentDetails";
import Solicitation from "@/pages/Solicitation";

export const router = createBrowserRouter([
  { path: "/", element: <Landing /> },
  { path: "/atendimento/:id", element: <AppointmentDetails /> },
  { path: "/login", element: <Login /> },
  { path: "/dashboard", element: <VolunteerDashboard /> },
  { path: "/solicitar", element: <Solicitation /> }
]);
