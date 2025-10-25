import {Component} from 'react'
import {Link} from 'react-router-dom'

class NotFound extends Component {
  render() {
    return (
      <div>
        <img
          src="https://gurudikdas.dikdasmen.go.id/assets/main/images/no-data.svg"
          alt="NotFound"
          className="image-container"
        />
        <h1>404 - Page Not Found</h1>
        <p>Sorry, the page you are looking for does not exists.</p>
        <Link to="/">Go Back to Login Page</Link>
      </div>
    )
  }
}

export default NotFound
