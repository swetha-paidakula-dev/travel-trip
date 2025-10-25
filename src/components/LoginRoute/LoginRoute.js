import {Component} from 'react'
import {withRouter} from 'react-router-dom'
import './LoginRoute.css'

class LoginRoute extends Component {
  state = {
    username: '',
    password: '',
    showPassword: false,
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  showPasswordChange = () => {
    this.setState(prevState => ({
      showPassword: !prevState.showPassword,
    }))
  }

  loginButtonClick = event => {
    event.preventDefault()

    const {username, password} = this.state
    const {history} = this.props

    const validUsers = [
      {username: 'chetan', password: 'princess@9'},
      {username: 'saira', password: 'vigor$life'},
      {username: 'deepak', password: 'lightstar@1'},
      {username: 'harshad', password: 'joy@85'},
      {username: 'rahul', password: 'rahul@2021'},
      {username: 'shravya', password: 'musical#stone'},
    ]

    const isValidUser = validUsers.some(
      person => person.username === username && person.password === password,
    )

    if (isValidUser) {
      console.log('Login user is successful')
      history.push('/home')
    } else {
      this.setState('Invalid username or password')
    }
  }

  render() {
    const {username, password, showPassword} = this.state

    return (
      <form className="login-form" onSubmit={this.loginButtonClick}>
        <div className="bg-container">
          <h1 className="heading-login">Travel Trip</h1>

          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={this.onChangeUsername}
          />
          <br />
          <label htmlFor="password">Password</label>
          <input
            type={showPassword ? 'text' : 'password'}
            id="password"
            value={password}
            onChange={this.onChangePassword}
          />
          <button
            type="button"
            onClick={this.showPasswordChange}
            data-testid="show-password"
            className="buttons"
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>

          <button className="buttons" type="submit">
            Login
          </button>
        </div>
      </form>
    )
  }
}

export default withRouter(LoginRoute)
