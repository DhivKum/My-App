

import { Button, Form, Input, Card, Typography } from "antd";
import { UserOutlined, MailOutlined, LockOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import "./register.css";

const { Title } = Typography;

const onFinish = (values) => {
  console.log("Registered:", values);
};

const Register = () => (
  <div className="register-container">
    <div className="register-wrapper">
      <Card className="register-card" variant="outlined">
        <div className="register-header">
          <Title level={3} className="register-title">Register to book your show tickets</Title>
        </div>
        <Form
          name="register"
          onFinish={onFinish}
          autoComplete="off"
          layout="vertical"
          size="large"
        >
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: "Please input your name!" }]}
          >
            <Input prefix={<UserOutlined />} placeholder="Enter your name" />
          </Form.Item>
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please input your email!" },
              { type: "email", message: "Please enter a valid email!" }
            ]}
          >
            <Input prefix={<MailOutlined />} placeholder="Enter your email" />
          </Form.Item>
          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please input your password!" }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Enter your password" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" className="register-button">
              Register
            </Button>
          </Form.Item>
        </Form>
        <div className="login-link">
          <span>Already have an account? </span>
          <Link to="/login" className="login-btn">Login</Link>
        </div>
      </Card>
    </div>
  </div>
);

export default Register;