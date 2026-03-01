import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [role, setRole] = useState("candidate");
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔐 Password Validation
  const validatePassword = (password) => {
    const regex = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{6,}$/;
    return regex.test(password);
  };
  const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

  const handleLogin = () => {
  let newErrors = {};

  if (!form.email.trim()) {
    newErrors.email = "Email is required";
  } else if (!validateEmail(form.email)) {
    newErrors.email = "Enter a valid email address";
  }

  if (!form.password.trim()) {
    newErrors.password = "Password is required";
  } else if (!validatePassword(form.password)) {
    newErrors.password =
      "Password must include 1 capital letter, 1 symbol, and min 6 characters";
  }

  setErrors(newErrors);

  if (Object.keys(newErrors).length === 0) {
    login(role);
    navigate("/dashboard");
  }
};
  return (
    <div className="flex flex-col gap-5">

      <h2 className="text-3xl font-bold text-center text-gray-800">
        Login
      </h2>

      {/* Email */}
      <div>
        <Input
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter your email"
        />
        {errors.email && (
          <p className="text-sm text-red-500 mt-1">
            {errors.email}
          </p>
        )}
      </div>

     {/* Password */}
<div className="relative">
  <label className="text-sm font-medium text-gray-700">
    Password
  </label>

  <input
    name="password"
    type={showPassword ? "text" : "password"}
    value={form.password}
    onChange={handleChange}
    placeholder="Enter password"
    className="w-full border rounded-xl px-4 py-2 pr-12 mt-1 focus:ring-2 focus:ring-blue-500"
  />

  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    className="absolute right-3 top-9 text-gray-500 hover:text-gray-700 transition"
  >
    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
  </button>

  {errors.password && (
    <p className="text-sm text-red-500 mt-1">
      {errors.password}
    </p>
  )}
</div>

      {/* Role Select */}
      <select
        onChange={(e) => setRole(e.target.value)}
        className="border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
      >
        <option value="candidate">Candidate</option>
        <option value="employer">Employer</option>
      </select>

      <Button onClick={handleLogin}>
  Login
</Button>

{/* Register Navigation */}
<p className="text-center text-sm text-gray-600">
  Don’t have an account?{" "}
  <Link
    to="/register"
    className="text-blue-600 font-medium hover:underline hover:text-blue-700 transition"
  >
    Register
  </Link>
</p>
    </div>
  );
}