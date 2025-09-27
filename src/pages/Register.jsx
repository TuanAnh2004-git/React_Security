import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:8080/api/auth/register";

function Register() {
  const [user, setUser] = useState({
    fullName: "",
    email: "",
    password: "",
    address: "",
    phone: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API, {
        ...user,
        roleNames: ["USER"], // 👈 thêm role mặc định
      });
      navigate("/login");
    } catch (err) {
      console.error("Register error:", err);
      alert("Đăng ký thất bại! Hãy thử lại.");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow p-4" style={{ width: "450px" }}>
        <h3 className="text-center mb-4">Đăng ký tài khoản</h3>
        <form onSubmit={handleRegister}>
          <div className="mb-3">
            <label className="form-label">Họ và tên</label>
            <input
              name="fullName"
              className="form-control"
              placeholder="Nhập họ và tên"
              value={user.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Nhập email"
              value={user.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Mật khẩu</label>
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Nhập mật khẩu"
              value={user.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Địa chỉ</label>
            <input
              name="address"
              className="form-control"
              placeholder="Nhập địa chỉ"
              value={user.address}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Số điện thoại</label>
            <input
              name="phone"
              className="form-control"
              placeholder="Nhập số điện thoại"
              value={user.phone}
              onChange={handleChange}
            />
          </div>

          <button className="btn btn-success w-100">Đăng ký</button>
        </form>

        <div className="text-center mt-3">
          <p className="mb-1">Đã có tài khoản?</p>
          <button
            className="btn btn-outline-primary w-100"
            onClick={() => navigate("/login")}
          >
            Đăng nhập ngay
          </button>
        </div>
      </div>
    </div>
  );
}

export default Register;
