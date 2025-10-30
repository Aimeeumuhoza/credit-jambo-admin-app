import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigation = useNavigate();

  const handleLogin = async () => {
    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:4000/api/auth/login",
        {
          email,
          password,
        }
      );
      console.log("Raw response:", response.data);

      const { accessToken, refreshToken } = response.data.data;
      const { message } = response.data || "Login successful";
      const { role, name, balance } = response.data.data.user;

      if (role !== "ADMIN") {
        toast.error("Access denied: Admins only");
        return;
      }

      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);
      localStorage.setItem("userName", name);
      localStorage.setItem("userBalance", balance.toString());
      setError("");
      toast.success(message);

      setTimeout(() => {
        navigation("/dashboard");
      }, 1000);
    } catch (err: any) {
      const errorMsg =
        err.response?.data?.message || "Login failed. Please try again.";
      setError(errorMsg);
      toast.error(errorMsg);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    handleLogin();
  };

  return (
    <div className="min-h-screen flex">
      <ToastContainer position="top-center" autoClose={5000} />
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-green-900 to-green-700 p-12 items-center justify-center">
        <div className="max-w-md text-white">
          <h1 className="text-5xl font-bold mb-4">
            Your Financial Growth Partner
          </h1>
          <p className="text-lg text-blue-100 leading-relaxed">
            Welcome to Credit Jambo! Log in to access your savings and credit
            accounts or sign up to start your financial journey with us.
          </p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-10">
          <div className="mb-2 gap-3 flex items-center justify-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              CREDIT
            </h2>
            <h2 className="text-3xl font-bold text-green-700 mb-8 text-center">
              JAMBO
            </h2>
          </div>
          <div className="mb-5 gap-3 flex items-center justify-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              ADMIN
            </h2>
            <h2 className="text-2xl font-bold text-green-700 mb-8 text-center">
              PORTAL
            </h2>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="example@gmail.com"
                required
              />
            </div>

            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent pr-12"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {error && <p className="text-red-500 text-center mb-4">{error}</p>}

            <button
              type="submit"
              className="w-full bg-green-900 text-white py-3 rounded-lg font-semibold hover:bg-green-800 transition duration-200 mb-6"
            >
              {loading ? "Loading..." : "Login"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
