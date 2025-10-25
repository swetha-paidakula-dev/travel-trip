import {Component} from 'react'
import './YourDetails.css'

class YourDetails extends Component {
  state = {
    name: '',
    startlocation: '',
    endlocation: '',
    errorMsg: '',
    activeAlert: false,
  }

  onChangeName = event => {
    this.setState({name: event.target.value})
  }

  onChangeStartLocation = event => {
    this.setState({startlocation: event.target.value})
  }

  onChangeEndLocation = event => {
    this.setState({endlocation: event.target.value})
  }

  clickNextButton = event => {
    event.preventDefault()
    const {name, startlocation, endlocation} = this.state

    if (name.trim() === '') {
      this.setState({errorMsg: 'Enter the Name'})
      return
    }

    if (startlocation.trim() === '') {
      this.setState({errorMsg: 'Enter Start Location'})
      return
    }

    if (endlocation.trim() === '') {
      this.setState({errorMsg: 'Enter End Location'})
      return
    }

    this.setState({errorMsg: '', activeAlert: true})
  }

  onClickContinueButton = () => {
    const {name, startlocation, endlocation} = this.state
    const {history} = this.props

    this.setState({activeAlert: false}, () => {
      history.push('/dates', {name, startlocation, endlocation})
    })
  }

  render() {
    const {name, startlocation, endlocation, errorMsg, activeAlert} = this.state

    return (
      <form className="details-form" onSubmit={this.clickNextButton}>
        <div className="bg-container">
          <h1 className="heading">Your Details</h1>
          <p className="details-info">Enter your name and location details</p>

          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={this.onChangeName}
          />
          <br />
          <label htmlFor="startlocation">Start Location</label>
          <input
            type="text"
            id="startlocation"
            value={startlocation}
            onChange={this.onChangeStartLocation}
          />
          <br />
          <label htmlFor="endlocation">End Location</label>
          <input
            type="text"
            id="endlocation"
            value={endlocation}
            onChange={this.onChangeEndLocation}
          />

          {errorMsg && <p className="error">{errorMsg}</p>}

          <button type="submit" className="button">
            Next
          </button>

          {activeAlert && (
            <div className="active-alert">
              <div className="alert-status">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/travel-trip-steps-successfully-completed-img.png"
                  alt="success"
                />
                <p>Success</p>
                <button
                  type="button"
                  className="button"
                  onClick={this.onClickContinueButton}
                >
                  Continue
                </button>
              </div>
            </div>
          )}
        </div>
      </form>
    )
  }
}

export default YourDetails
