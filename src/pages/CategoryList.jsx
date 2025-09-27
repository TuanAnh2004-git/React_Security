import { useEffect, useState } from "react";
import { Table, Tag, message } from "antd";
import axios from "axios";

const API = "http://localhost:8080/api/admin/categories";

function CategoryList() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API, {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
      });
      setCategories(res.data);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 403) {
        message.error("Bạn không có quyền xem danh sách danh mục");
      } else {
        message.error("Lỗi tải danh mục");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const columns = [
    { title: "ID", dataIndex: "id" },
    { title: "Tên danh mục", dataIndex: "name" },
    {
      title: "Trạng thái",
      dataIndex: "status",
      render: (status) => (
        <Tag color={status === "ACTIVE" ? "green" : "red"}>{status}</Tag>
      ),
    },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h2>Danh sách Danh mục</h2>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={categories}
        loading={loading}
        bordered
      />
    </div>
  );
}

export default CategoryList;
