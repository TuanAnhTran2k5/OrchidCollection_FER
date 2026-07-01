import {
  Accordion,
  Card,
  Col,
  Container,
  Row,
  Tab,
  Tabs,
} from "react-bootstrap";

function AboutPage() {
  return (
    <Container className="py-5 mb-5">
      <h1 className="text-center mb-4">About Orchid Collection</h1>

      <Row className="justify-content-center">
        <Col lg={9}>
          <Card className="about-card">
            <Card.Body>
              <Tabs defaultActiveKey="project" className="mb-4">
                <Tab eventKey="project" title="Project">
                  <p>
                    Orchid Collection is a React application built for FER Lab.
                    It displays orchid information, supports routing, detail
                    pages, dark/light theme, and responsive UI.
                  </p>
                </Tab>

                <Tab eventKey="technology" title="Technology">
                  <p>
                    This project uses ReactJS, React Router, React Hooks, Custom
                    Hook, React Bootstrap, and CSS variables for theme styling.
                  </p>
                </Tab>

                <Tab eventKey="student" title="Student">
                  <p>
                    This page introduces the project and demonstrates the use of
                    React Bootstrap components such as Tabs, Accordion, Card,
                    Container, Row, and Col.
                  </p>
                </Tab>
              </Tabs>

              <Accordion defaultActiveKey="0">
                <Accordion.Item eventKey="0">
                  <Accordion.Header>Lab 1 - React Components</Accordion.Header>
                  <Accordion.Body>
                    Created Orchid components and displayed 16 orchids from
                    ListOfOrchids.js using map().
                  </Accordion.Body>
                </Accordion.Item>

                <Accordion.Item eventKey="1">
                  <Accordion.Header>Lab 2 - React Hooks</Accordion.Header>
                  <Accordion.Body>
                    Added Modal Detail, dark/light theme toggle, and custom hook
                    useTheme.
                  </Accordion.Body>
                </Accordion.Item>

                <Accordion.Item eventKey="2">
                  <Accordion.Header>Lab 3 - React Router</Accordion.Header>
                  <Accordion.Body>
                    Added Home, Detail, and Contact routes using React Router.
                  </Accordion.Body>
                </Accordion.Item>

                <Accordion.Item eventKey="3">
                  <Accordion.Header>Lab 4 - React UI Library</Accordion.Header>
                  <Accordion.Body>
                    Redesigned the application using React Bootstrap components
                    and responsive layout.
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default AboutPage;
