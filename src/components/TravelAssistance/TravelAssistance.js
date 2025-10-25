import {Component} from 'react'

const travelAssistanceList = [
  {value: 'car', displayText: 'Car'},
  {value: 'flight', displayText: 'Flight'},
  {value: 'bus', displayText: 'Bus'},
  {value: 'train', displayText: 'Train'},
]

class TravelAssistance extends Component {
  state = {
    travelassistance: '',
    errorMsg: '',
    activeAlert: false,
  }

  onChangeTravelAssistance = event => {
    this.setState({travelassistance: event.target.value})
  }

  onClickPreviousButton = event => {
    event.preventDefault()
    const {history, location} = this.props
    const {
      name,
      startlocation,
      endlocation,
      startDate,
      endDate,
      adults,
      children,
      infants,
    } = location.state || {}

    history.push('/guests', {
      name,
      startlocation,
      endlocation,
      startDate,
      endDate,
      adults,
      children,
      infants,
    })
  }

  onClickNextButton = event => {
    event.preventDefault()
    const {travelassistance} = this.state

    if (!travelassistance) {
      this.setState({errorMsg: 'Please select a travel assistance mode'})
      return
    }

    this.setState({errorMsg: '', activeAlert: true}) // Show modal on success
  }

  onClickContinueButton = () => {
    const {history, location} = this.props
    const {
      name,
      startlocation,
      endlocation,
      startDate,
      endDate,
      adults,
      children,
      infants,
    } = location.state || {}

    const {travelassistance} = this.state

    this.setState({activeAlert: false}, () => {
      history.push('/confirmation', {
        name,
        startlocation,
        endlocation,
        startDate,
        endDate,
        adults,
        children,
        infants,
        travelassistance,
      })
    })
  }

  render() {
    const {travelassistance, errorMsg, activeAlert} = this.state

    return (
      <form className="assistance-form">
        <div className="bg-container">
          <h1 className="heading1">Travel Assistance</h1>
          <p className="travel-info">Select your travel assistance</p>
          <label htmlFor="travelassistance">Travel Assistance</label>
          <select
            id="travelassistance"
            value={travelassistance}
            onChange={this.onChangeTravelAssistance}
          >
            <option value="">Select a mode of travel</option>
            {travelAssistanceList.map(option => (
              <option key={option.value} value={option.value}>
                {option.displayText}
              </option>
            ))}
          </select>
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
            type="button"
            className="button"
            onClick={this.onClickNextButton}
          >
            Next
          </button>
          {activeAlert && (
            <div>
              <div>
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

export default TravelAssistance
