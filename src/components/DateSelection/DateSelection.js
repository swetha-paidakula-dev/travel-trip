import {Component} from 'react'

class Dates extends Component {
  state = {
    startDate: '',
    endDate: '',
    errorMsg: '',
    activeAlert: false,
  }

  onChangeStartDate = event => {
    this.setState({startDate: event.target.value})
  }

  onChangeEndDate = event => {
    this.setState({endDate: event.target.value})
  }

  onClickPreviousButton = event => {
    event.preventDefault()
    const {history, location} = this.props
    const {name, startlocation, endlocation} = location.state || {}

    history.push('/your-details', {
      name,
      startlocation,
      endlocation,
    })
  }

  onClickNextButton = event => {
    event.preventDefault()
    const {startDate, endDate} = this.state

    if (!startDate) {
      this.setState({errorMsg: 'Select start date'})
      return
    }

    if (!endDate) {
      this.setState({errorMsg: 'Select end date'})
      return
    }

    if (new Date(endDate) < new Date(startDate)) {
      this.setState({
        errorMsg: 'The end date cannot be less than the start date',
      })
      return
    }

    this.setState({errorMsg: '', activeAlert: true})
  }

  onClickContinueButton = () => {
    const {startDate, endDate} = this.state
    const {history, location} = this.props
    const {name, startlocation, endlocation} = location.state || {}

    this.setState({activeAlert: false}, () => {
      history.push('/guests', {
        name,
        startlocation,
        endlocation,
        startDate,
        endDate,
      })
    })
  }

  render() {
    const {startDate, endDate, errorMsg, activeAlert} = this.state

    return (
      <form className="dates-form">
        <div className="bg-container">
          <h1 className="heading-dates">Date Selection</h1>
          <p className="dates-info">Enter start and end date</p>
          <label htmlFor="start-date">Start Date</label>
          <input
            type="date"
            id="start-date"
            value={startDate}
            onChange={this.onChangeStartDate}
          />
          <br />
          <label htmlFor="end-date">End Date</label>
          <input
            type="date"
            id="end-date"
            value={endDate}
            onChange={this.onChangeEndDate}
          />
          <br />
          {errorMsg && <p className="error">{errorMsg}</p>}
          <button
            type="button"
            className="button"
            onClick={this.onClickPreviousButton}
          >
            Previous
          </button>
          <br />
          <button
            type="submit"
            className="button"
            onClick={this.onClickNextButton}
          >
            Next
          </button>
          <br />
          {activeAlert && (
            <div className="active-alert">
              <div className="alert-status">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/travel-trip-steps-successfully-completed-img.png"
                  alt="success"
                />
                <p>Success</p>
                <button type="button" onClick={this.onClickContinueButton}>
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

export default Dates
