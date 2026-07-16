import "./login.css";
import { MdEmail } from "react-icons/md";
import { FaLock } from "react-icons/fa";

function Login() {
  return (
    <div className="login-container">
      <div className="login-card">
        <h1>💬 Chat App</h1>

        <p>Welcome Back!</p>

        <div className="input-group">
          <MdEmail className="icon" />
          <input
            type="email"
            placeholder="Enter your email"
          />
        </div>

        <div className="input-group">
          <FaLock className="icon" />
          <input
            type="password"
            placeholder="Enter your password"
          />
        </div>

        <button>Login</button>

        <p>
          Don't have an account? <span>Register</span>
        </p>
      </div>
    </div>
  );
}

export default Login;