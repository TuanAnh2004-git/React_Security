import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:8080/api/auth/login";

function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(API, { email, password });
      const token = res.data.token;

      // lưu token vào localStorage
      localStorage.setItem("token", token);

      // decode token để lấy roles
      const payload = JSON.parse(atob(token.split(".")[1]));
      const roles = payload.roles || [];
      const user = { email: payload.sub, roles };

      setUser(user);

      if (roles.includes("ADMIN")) {
        navigate("/users");
      } else if (roles.includes("MANAGE")) {
        navigate("/categories");
      } else {
        navigate("/product");
      }
    } catch (err) {
      alert("Sai email hoặc mật khẩu!");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow p-4" style={{ width: "400px" }}>
        <h3 className="text-center mb-4">Đăng nhập</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Nhập email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Mật khẩu</label>
            <input
              type="password"
              className="form-control"
              placeholder="Nhập mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Đăng nhập
          </button>
        </form>

        <div className="text-center mt-3">
          <p className="mb-1">Chưa có tài khoản?</p>
          <button
            className="btn btn-outline-success w-100"
            onClick={() => navigate("/register")}
          >
            Đăng ký ngay
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
