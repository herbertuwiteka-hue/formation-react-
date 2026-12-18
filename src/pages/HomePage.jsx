import { Link, useNavigate } from 'react-router-dom';

function HomePage() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Welcome to the Home Page</h1>
      <p>This is the main content of the home page.</p>

      <button onClick={() => {
        navigate('/login');
      }}>Deconnexion</button>
      {/* <Link to="/login">Deconnexion</Link> */}
    </div>
  );
}

export default HomePage;