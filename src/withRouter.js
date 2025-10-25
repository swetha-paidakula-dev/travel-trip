import { useNavigate, useLocation } from 'react-router-dom';

const withRouter = Component => props => {
  const navigate = useNavigate();
  const location = useLocation();
  return <Component {...props} navigate={navigate} location={location} />;
};

export default withRouter;
