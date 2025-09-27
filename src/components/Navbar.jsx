import { Link, useNavigate } from "react-router-dom";
import {
  Navbar as BootstrapNavbar,
  Nav,
  Container,
  Button,
} from "react-bootstrap";

function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };

  return (
    <BootstrapNavbar bg="dark" variant="dark" expand="lg" className="mb-4">
      <Container>
        {/* Logo */}
        <BootstrapNavbar.Brand as={Link} to="/">
          Shop Management
        </BootstrapNavbar.Brand>

        {/* Toggle cho mobile */}
        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />

        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/product">
              Product
            </Nav.Link>
            <Nav.Link as={Link} to="/register">
              Register
            </Nav.Link>

            {user?.roles.includes("ADMIN") && (
              <Nav.Link as={Link} to="/users">
                UserList
              </Nav.Link>
            )}

            {(user?.roles.includes("ADMIN") ||
              user?.roles.includes("MANAGE")) && (
              <Nav.Link as={Link} to="/categories">
                CategoryList
              </Nav.Link>
            )}
          </Nav>

          <Nav className="ms-auto">
            {user ? (
              <>
                <Nav.Link disabled>
                  Xin chào, ({user.roles.join(", ")})
                </Nav.Link>
                <Button
                  variant="outline-light"
                  size="sm"
                  onClick={handleLogout}
                >
                  Đăng xuất
                </Button>
              </>
            ) : (
              <Nav.Link as={Link} to="/login">
                Đăng nhập
              </Nav.Link>
            )}
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}

export default Navbar;
