import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import DashboardRoutes from "./Routes/DashboardRoutes";
import Login from "./pages/Login";

const ProtectedAuthPage = ({ children }: any) => {
  const authToken = localStorage.getItem("accessToken");

  if (authToken) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

const App = () => {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedAuthPage>
              <Login />
            </ProtectedAuthPage>
          }
        />
        <Route path="/dashboard/*" element={<DashboardRoutes />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
