import {useHistory, useLocation} from 'react-router-dom'
import './SuccessPage.css'

const SuccessPage = () => {
  const history = useHistory()
  const location = useLocation()
  const data = location.state || {}

  const onClickNext = event => {
    event.preventDefault()
    history.push('/mytrips', data)
  }

  return (
    <div
      className="success-page"
      style={{textAlign: 'center', padding: '20px'}}
    >
      <img
        src="https://assets.ccbp.in/frontend/react-js/travel-trip-steps-successfully-completed-img.png"
        alt="success"
        style={{width: '300px', marginBottom: '30px'}}
      />
      <h1>Good! Happy Journey</h1>
      <p>Your booking is successful. Thank you! Visit again.</p>
      <button type="button" className="button" onClick={onClickNext}>
        Next
      </button>
    </div>
  )
}

export default SuccessPage
