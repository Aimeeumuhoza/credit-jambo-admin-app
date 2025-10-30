import { ReactNode, useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import {jwtDecode} from "jwt-decode";
import axios from "axios";

interface CheckRoleProps {
  children: ReactNode;
  requiredRole?: string | null;
}

interface JwtPayload {
  role?: string;
  exp?: number;
}

const isTokenValid = (token: string | null) => {
  if (!token) return false;
  try {
    const decoded: JwtPayload = jwtDecode(token);
    return !decoded.exp || Date.now() < decoded.exp * 1000;
  } catch {
    return false;
  }
};

const refreshAccessToken = async (refreshToken: string) => {
  try {
    const response = await axios.post(
      "http://localhost:4000/api/auth/refresh-token",
      { refreshToken },
      { headers: { "Content-Type": "application/json" } }
    );
    const { accessToken } = response.data.data;
    localStorage.setItem("accessToken", accessToken);
    return accessToken;
  } catch {
    return null;
  }
};

const CheckRole: React.FC<CheckRoleProps> = ({ children, requiredRole = null }) => {
  const location = useLocation();
  const [validToken, setValidToken] = useState<boolean | null>(null);

  useEffect(() => {
    const verifyToken = async () => {
      let token = localStorage.getItem("accessToken");
      const refreshToken = localStorage.getItem("refreshToken");

      if (!isTokenValid(token) && refreshToken) {
        token = await refreshAccessToken(refreshToken);
      }

      setValidToken(isTokenValid(token));
    };
    verifyToken();
  }, []);

  if (validToken === null) return null; 
  if (!validToken) {
    localStorage.clear();
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  const token = localStorage.getItem("accessToken")!;
  const decoded: JwtPayload = jwtDecode(token);
  const userRole = decoded.role;

  if (requiredRole && userRole !== requiredRole) {
    return <Navigate to="/dashboard" replace state={{ error: "Unauthorized access" }} />;
  }

  return <>{children}</>;
};

export default CheckRole;
