import { Badge, Button, Col, Container, Image, Row } from "react-bootstrap";
import { Code2, GraduationCap, Mail, User } from "lucide-react";
import { useSelector } from "react-redux";

import "../SCSS/profile.scss";

function ProfilePage() {
  const user = useSelector((state) => state.auth.user);

  return (
    <Container fluid className="profile-page py-5">
      <Row className="justify-content-center">
        <Col lg={9}>
          <div className="profile-window">
            {/* Title bar giả lập code editor */}
            <div className="window-titlebar">
              <div className="window-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>
              <span className="window-filename">profile.jsx</span>
            </div>

            <Row className="g-0">
              {/* Sidebar trái: avatar + tên */}
              <Col md={4} className="profile-sidebar">
                <div className="profile-avatar">
                  {user?.avatarUrl ? (
                    <Image
                      src={user.avatarUrl}
                      alt={user.fullName}
                      roundedCircle
                      width={120}
                      height={120}
                    />
                  ) : (
                    <User size={64} />
                  )}
                </div>

                <h2 className="profile-name">
                  {user?.fullName || "Guest User"}
                </h2>

                <p className="profile-role">
                  <span className="role-bracket">&lt;</span>
                  Front-End Developer Student
                  <span className="role-bracket">/&gt;</span>
                </p>

                <div className="profile-skills">
                  <Badge bg="primary">ReactJS</Badge>
                  <Badge bg="success">React Bootstrap</Badge>
                  <Badge bg="warning">SCSS</Badge>
                  <Badge bg="danger">JavaScript</Badge>
                </div>

                <Button variant="primary" className="profile-btn">
                  View My Projects
                </Button>
              </Col>

              {/* Phần nội dung phải: code block style */}
              <Col md={8} className="profile-content">
                <p className="code-line code-comment">
                  // About me
                </p>

                <p className="code-line">
                  <span className="code-keyword">const</span>{" "}
                  <span className="code-var">aboutMe</span> = {"{"}
                </p>

                <p className="code-line code-indent">
                  <span className="code-key">name</span>:{" "}
                  <span className="code-string">
                    "{user?.fullName || "Guest User"}"
                  </span>
                  ,
                </p>

                <p className="code-line code-indent">
                  <span className="code-key">bio</span>:{" "}
                  <span className="code-string">
                    "Software Engineering student at FPT University, learning
                    ReactJS, React Bootstrap, React Router, and modern
                    front-end development."
                  </span>
                  ,
                </p>

                <p className="code-line">{"};"}</p>

                <div className="profile-info">
                  <p>
                    <GraduationCap size={18} />
                    FPT University — Software Engineering
                  </p>

                  <p>
                    <Code2 size={18} />
                    ReactJS, JavaScript, HTML, CSS, Bootstrap
                  </p>

                  <p>
                    <Mail size={18} />
                    {user?.email || "No email available"}
                  </p>
                </div>
              </Col>
            </Row>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default ProfilePage;