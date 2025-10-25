import {Component} from 'react'

class Guests extends Component {
  state = {
    adults: 1,
    children: 0,
    infants: 0,
    errorMsg: '',
    activeAlert: false,
  }

  onChangeAdults = event => {
    this.setState({adults: parseInt(event.target.value)})
  }

  onChangeChildren = event => {
    this.setState({children: parseInt(event.target.value)})
  }

  onChangeInfants = event => {
    this.setState({infants: parseInt(event.target.value)})
  }

  onClickPreviousButton = event => {
    event.preventDefault()
    const {history, location} = this.props
    const {name, startlocation, endlocation, startDate, endDate} =
      location.state || {}

    history.push('/dates', {
      name,
      startlocation,
      endlocation,
      startDate,
      endDate,
    })
  }

  onClickNextButton = event => {
    event.preventDefault()
    const {adults, children, infants} = this.state

    if (adults === '' || adults <= 0) {
      this.setState({errorMsg: 'Please enter a valid number of adults'})
      return
    }

    if (children === '' || children < 0) {
      this.setState({errorMsg: 'Please enter a valid number of children'})
      return
    }

    if (infants === '' || infants < 0) {
      this.setState({errorMsg: 'Please enter a valid number of infants'})
      return
    }

    this.setState({errorMsg: '', activeAlert: true})
  }

  onClickContinueButton = () => {
    const {history, location} = this.props
    const {adults, children, infants} = this.state
    const {name, startlocation, endlocation, startDate, endDate} =
      location.state || {}

    this.setState({activeAlert: false}, () => {
      history.push('/travel-assistance', {
        name,
        startlocation,
        endlocation,
        startDate,
        endDate,
        adults,
        children,
        infants,
      })
    })
  }

  render() {
    const {adults, children, infants, errorMsg, activeAlert} = this.state

    return (
      <form>
        <div className="bg-container">
          <h1 className="heading-g">Guests</h1>
          <p className="guests-info">Enter Guests</p>
          <label htmlFor="adults">Adults (Age 13+)</label>
          <input
            type="number"
            id="adults"
            min="1"
            value={adults}
            onChange={this.onChangeAdults}
          />
          <br />
          <label htmlFor="children">Children (Age 2–12)</label>
          <input
            type="number"
            id="children"
            min="0"
            value={children}
            onChange={this.onChangeChildren}
          />
          <br />
          <label htmlFor="infants">Infants (Under 2)</label>
          <input
            type="number"
            id="infants"
            min="0"
            value={infants}
            onChange={this.onChangeInfants}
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

export default Guests
