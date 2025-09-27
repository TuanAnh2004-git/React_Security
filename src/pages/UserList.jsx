// src/pages/UserList.jsx
import { useEffect, useState } from "react";
import {
  Table,
  Tag,
  Button,
  Space,
  Popconfirm,
  message,
  Modal,
  Form,
  Input,
  Select,
} from "antd";
import axios from "axios";

const API = "http://localhost:8080/api/admin/users";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API, {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
      });
      setUsers(res.data);
    } catch (err) {
      console.error(err);
      message.error("Lỗi tải danh sách user");
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id) => {
    try {
      await axios.delete(`${API}/${id}`, {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
      });
      message.success("Xóa user thành công");
      fetchUsers();
    } catch (err) {
      console.error(err);
      message.error("Không thể xóa user");
    }
  };

  const createUser = async (values) => {
    try {
      await axios.post(API, values, {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
      });
      message.success("Thêm user thành công");
      setIsModalOpen(false);
      form.resetFields();
      fetchUsers();
    } catch (err) {
      console.error(err);
      message.error("Không thể thêm user");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const columns = [
    { title: "ID", dataIndex: "id" },
    { title: "Họ tên", dataIndex: "fullName" },
    { title: "Email", dataIndex: "email" },
    { title: "Địa chỉ", dataIndex: "address" },
    { title: "Số điện thoại", dataIndex: "phone" },
    {
      title: "Trạng thái",
      dataIndex: "status",
      render: (status) => (
        <Tag color={status === "ACTIVE" ? "green" : "red"}>{status}</Tag>
      ),
    },
    {
      title: "Quyền",
      dataIndex: "roles",
      render: (roles) =>
        roles?.map((r) => (
          <Tag color="blue" key={r.id}>
            {r.name}
          </Tag>
        )),
    },
    {
      title: "Hành động",
      render: (_, record) => (
        <Space>
          <Button type="primary">Sửa</Button>
          <Popconfirm
            title="Bạn có chắc muốn xóa?"
            onConfirm={() => deleteUser(record.id)}
          >
            <Button danger>Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h2>Danh sách User</h2>
      <Button type="primary" onClick={() => setIsModalOpen(true)}>
        + Thêm User
      </Button>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={users}
        loading={loading}
        bordered
        style={{ marginTop: 20 }}
      />

      {/* Modal thêm user */}
      {/* Modal thêm user */}
      <Modal
        title="Thêm User"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onOk={() => form.submit()}
        okText="Lưu"
        cancelText="Hủy"
      >
        <Form form={form} layout="vertical" onFinish={createUser}>
          <Form.Item
            label="Họ tên"
            name="fullName"
            rules={[{ required: true, message: "Nhập họ tên" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true, message: "Nhập email" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Mật khẩu"
            name="password"
            rules={[{ required: true, message: "Nhập mật khẩu" }]}
          >
            <Input.Password />
          </Form.Item>

          {/* 👇 Thêm địa chỉ */}
          <Form.Item label="Địa chỉ" name="address">
            <Input placeholder="Nhập địa chỉ" />
          </Form.Item>

          {/* 👇 Thêm số điện thoại */}
          <Form.Item label="Số điện thoại" name="phone">
            <Input placeholder="Nhập số điện thoại" />
          </Form.Item>

          <Form.Item
            label="Quyền"
            name="roles"
            rules={[{ required: true, message: "Chọn ít nhất 1 quyền" }]}
          >
            <Select mode="multiple" placeholder="Chọn quyền">
              <Select.Option value="USER">USER</Select.Option>
              <Select.Option value="ADMIN">ADMIN</Select.Option>
              <Select.Option value="MANAGE">MANAGE</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default UserList;
