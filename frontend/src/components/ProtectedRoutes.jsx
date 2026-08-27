import { Navigate, Outlet } from "react-router-dom";

// Route guard for the authenticated app. Used as a layout route in App.jsx: when a
// user is stored it renders the nested routes via <Outlet/>, otherwise it redirects
// to /login. (Switched from a children prop to <Outlet/> so it can wrap a route tree.)
const ProtectedRoute = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
