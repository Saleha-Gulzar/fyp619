
import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function RefreshHandler({ setIsAuthenticated }) {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (!stored) {
      setIsAuthenticated(false);
      return;
    }

    const user = JSON.parse(stored);
    setIsAuthenticated(true);

    // Only redirect if landing on root/login/signup
    const isLanding =
      location.pathname === "/" ||
      location.pathname === "/login" ||
      location.pathname === "/signup";

    if (isLanding) {
      
      if (user.role === "Admin") {
        navigate("/users", { replace: true });
    } 
    else if (user.role === "Supervisor") {
        navigate("/newPlantsInDatabase", { replace: true });
    }
    else {
        navigate("/home", { replace: true });
      }
    }
   
  }, [location.pathname, navigate, setIsAuthenticated]);

  return null;
}
