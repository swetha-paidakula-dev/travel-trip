import {Component} from 'react'

class Confirmation extends Component {
  onClickConfirm = event => {
    event.preventDefault()
    const {history, location} = this.props
    const data = location.state || {}
    history.push('/success', data)
  }

  onClickCancel = event => {
    event.preventDefault()
    const {history} = this.props
    history.push('/your-details')
  }

  render() {
    const {location} = this.props
    const {
      name,
      startlocation,
      endlocation,
      startDate,
      endDate,
      adults,
      children,
      infants,
      travelassistance,
    } = location.state || {}

    return (
      <div className="bg-container">
        <h1 className="heading2">Confirm Your Trip</h1>
        <p>Name: {name}</p>
        <p>Start Location: {startlocation}</p>
        <p>End Location: {endlocation}</p>
        <p>Start Date: {startDate}</p>
        <p>End Date: {endDate}</p>
        <p>Adults: {adults}</p>
        <p>Children: {children}</p>
        <p>Infants: {infants}</p>
        <p>Travel Assistance: {travelassistance}</p>

        <button type="button" className="button" onClick={this.onClickCancel}>
          Cancel
        </button>
        <button type="button" className="button" onClick={this.onClickConfirm}>
          Confirm
        </button>
      </div>
    )
  }
}

export default Confirmation
