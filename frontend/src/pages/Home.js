
import { useContext } from 'react';
import { UserContext } from '../App';

import './Home.css'

const Home = () => {
    const { user } = useContext(UserContext);

    const logout = () => {
        localStorage.removeItem('user');
        window.location.reload();
    }

    return (
        <div className="home-container">
            <h1>Welcome to the Frontend Application</h1>
            <p>Welcome, {user.user}!</p>
            <button onClick={logout}>Logout</button>
            <h2>Data from Backend:</h2>
        </div>
    );
}

export default Home;