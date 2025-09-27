import { useEffect, useState } from "react";
import axios from "axios";

const API_PRODUCTS = "http://localhost:8080/api/products";
const API_CART = "http://localhost:8080/api/cart/add";

const USER_ID = 1; // giả sử, sau này lấy từ token

function ProductList() {
  const [products, setProducts] = useState([]);
  const token = localStorage.getItem("token"); // kiểm tra đăng nhập

  useEffect(() => {
    axios
      .get(API_PRODUCTS)
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.error("Lỗi khi tải sản phẩm:", err);
      });
  }, []);

  const addToCart = (productId) => {
    const cartItem = {
      quantity: 1,
      user: { id: USER_ID },
      product: { id: productId },
    };

    axios
      .post(API_CART, cartItem)
      .then(() => {
        alert("Đã thêm vào giỏ hàng!");
      })
      .catch((err) => {
        console.error("Lỗi khi thêm giỏ hàng:", err);
      });
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Danh sách sản phẩm</h2>
      <div className="row">
        {products.map((p) => (
          <div className="col-md-3 mb-4" key={p.id}>
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">{p.name}</h5>
                <p className="card-text">Giá: {p.price.toLocaleString()} VND</p>
                <p className="card-text">Tồn kho: {p.stock}</p>
                <p className="card-text">
                  Loại: {p.category ? p.category.name : "Chưa có"}
                </p>
                <span
                  className={`badge ${
                    p.status ? "bg-success" : "bg-secondary"
                  }`}
                >
                  {p.status ? "Đang bán" : "Ngừng bán"}
                </span>
              </div>

              {/* 👉 Chỉ hiển thị nút nếu đã đăng nhập */}
              {token && (
                <button
                  className="btn btn-primary btn-sm mt-2"
                  onClick={() => addToCart(p.id)}
                  disabled={!p.status}
                >
                  Thêm vào giỏ
                </button>
              )}
            </div>
          </div>
        ))}

        {products.length === 0 && (
          <p className="text-muted">Không có sản phẩm nào.</p>
        )}
      </div>
    </div>
  );
}

export default ProductList;
