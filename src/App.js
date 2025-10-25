import {Route, Switch} from 'react-router-dom'
import LoginRoute from './components/LoginRoute/LoginRoute'
import YourDetails from './components/YourDetails/YourDetails'
import DateSelection from './components/DateSelection/DateSelection'
import Guests from './components/Guests/Guests'
import TravelAssistance from './components/TravelAssistance/TravelAssistance'
import Confirmation from './components/Confirmation/Confirmation'
import NotFound from './components/NotFound/NotFound'
import SuccessPage from './components/SuccessPage/SuccessPage'
import HomeRoute from './components/HomeRoute/HomeRoute'
import MyTrips from './components/MyTrips/MyTrips'

function App() {
  return (
      <Switch>
        <Route exact path="/" component={LoginRoute} />
        <Route exact path="/your-details" component={YourDetails} />
        <Route exact path="/dates" component={DateSelection} />
        <Route exact path="/guests" component={Guests} />
        <Route exact path="/travel-assistance" component={TravelAssistance} />
        <Route exact path="/confirmation" component={Confirmation} />
        <Route exact path="/success" component={SuccessPage} />
        <Route exact path="/home" component={HomeRoute} />
        <Route exact path="/mytrips" component={MyTrips} />
        <Route component={NotFound} />
      </Switch>
  )
}

export default App
