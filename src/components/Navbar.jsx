import {Link} from 'react-router-dom'
const Navbar = () => {
    return (<>
        <nav className="navbar navbar-expand-lg bg-primary">
  <div className="container-fluid">
    <Link className="navbar-brand fw-2 text-light fs-4" to="/">
      Portfolio
    </Link>
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarText"
      aria-controls="navbarText"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarText">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active fw-4 text-light fs-4" aria-current="page" to="/home">
        Home
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link active fw-4 text-light fs-4" aria-current="page" to="/about">
        About
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link fw-4 text-light fs-4" to="/qualification">
            Qualification
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link fw-4 text-light fs-4" to="/skills">
            Skill
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link fw-4 text-light fs-4" to="/project">
            Projects
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link fw-4 text-light fs-4" to="/service">
            Service
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link fw-4 text-light fs-4" to="/certificate">
            Certificate
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link fw-4 text-light fs-4" to="/contact">
            Contact
          </Link>
        </li>
      </ul>
      <span className="navbar-text fw-4 text-light fs-4">shwetashweta96436@gmail.com</span>
    </div>
  </div>
</nav>










    </>)

}
export default Navbar;