import { Navbar, Nav, Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function NavbarComponent() {
  return (
    <Navbar bg='dark' variant='dark'>
      <Container>
        <Navbar.Brand>Vi-Notes</Navbar.Brand>

        <Nav>
          <Nav.Link as={Link} to='/'>
            Home
          </Nav.Link>

          <Nav.Link as={Link} to='/dashboard'>
            Dashboard
          </Nav.Link>

          <Nav.Link as={Link} to='/reports'>
            Reports
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  )
}

export default NavbarComponent