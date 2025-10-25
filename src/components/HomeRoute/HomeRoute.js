import {Component} from 'react'
import {withRouter, Link} from 'react-router-dom'
import './HomeRoute.css'

class NavBar extends Component {
  logoutButton = () => {
    const {history} = this.props
    history.push('/')
  }

  bookANewTrip = () => {
    const {history} = this.props
    history.push('/your-details')
  }

  render() {
    return (
      <div className="navbar-container">
        <nav className="navbar">
          <h1 className="heading-h">Travel Trip</h1>
          <ul className="nav-items">
            <li className="nav-item">
              <Link to="/your-details" className="nav-link">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/mytrips" className="nav-link">
                My Trips
              </Link>
            </li>
            <li className="nav-item">
              <button type="button" onClick={this.logoutButton}>
                Logout
              </button>
            </li>
          </ul>
        </nav>
        <div className="info-container">
          <div className="info-text">
            <h1 className="info-heading">Travel. Relax. Memories.</h1>
            <p className="para-info">
              With travel trip you can experience new travel and the best
              tourist destinations.
            </p>
            <button
              type="button"
              className="button"
              onClick={this.bookANewTrip}
            >
              Book a new trip
            </button>
          </div>
          <div className="image-container">
            <img
              src="https://traveladvisor-india.com/assets/img/hero/hero-img.png"
              alt="Scenic travel destination"
              className="image-container"
            />
          </div>
        </div>
      </div>
    )
  }
}

export default withRouter(NavBar)
