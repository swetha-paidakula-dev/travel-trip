import { Component } from 'react'
import './MyTrips.css'

class MyTrips extends Component {
  state = {
    isTripCancelled: false,
  }

  sendTripToServer = async tripData => {
    try {
      const response = await fetch('http://localhost:5000/user/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(tripData),
      })
      const data = await response.json()
      console.log('Server Response:', data)
    } catch (error) {
      console.error('Error sending trip to server:', error)
    }
  }

  onClickcancelbutton = event => {
    event.preventDefault()
    this.setState({ isTripCancelled: true })
    const { history } = this.props
    history.push('/your-details')
  }

  onClickbookanewtripbutton = event => {
    event.preventDefault()
    const { history } = this.props
    history.push('/home')
  }

  onClickokbutton = async event => {
    event.preventDefault()
    const { history, location } = this.props
    const { name, startlocation, endlocation, startDate, endDate } =
      location.state || {}

    const tripData = { name, startlocation, endlocation, startDate, endDate }

    localStorage.setItem('tripData', JSON.stringify(tripData))


    await this.sendTripToServer(tripData)

    history.push('/home')
  }

  render() {
    const { location } = this.props
    let tripData = location.state

    if (!tripData) {
      const storedData = localStorage.getItem('tripData')
      tripData = storedData ? JSON.parse(storedData) : {}
    }

    const { name, startlocation, endlocation, startDate, endDate } = tripData || {}
    const { isTripCancelled } = this.state

    return (
      <div className="mytrips-page">
        {!isTripCancelled && name ? (
          <>
            <h1>My Trips</h1>
            <p>Name: {name}</p>
            <p>Start Location: {startlocation}</p>
            <p>End Location: {endlocation}</p>
            <p>Start Date: {startDate}</p>
            <p>End Date: {endDate}</p>
            <button
              type="button"
              className="button"
              onClick={this.onClickcancelbutton}
            >
              Cancel
            </button>
            <button
              type="button"
              className="button"
              onClick={this.onClickokbutton}
            >
              OK
            </button>
          </>
        ) : (
          <>
            <h1>No Trip Details Found!</h1>
            <p>When you book a new trip, your trip details will appear here.</p>
            <button type="button" onClick={this.onClickbookanewtripbutton}>
              Book a New Trip
            </button>
          </>
        )}
      </div>
    )
  }
}

export default MyTrips
