import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { UserContext } from '../../App';
import axios from 'axios';
import './Login.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const { setUser } = useContext(UserContext);

    const handleLogin = async (e) => {
        e.preventDefault();

        if (!email || !password) {
            setError('All fields are required');
            return;
        }

        try {
            const response = await axios.post('http://localhost:3001/login', { email: email, password: password });
            localStorage.setItem('user', JSON.stringify(response.data));
            setUser(JSON.parse(localStorage.getItem('user')));
            setError(null);
            console.log('Login successful:', response.data);
        } catch (error) {
            setError(JSON.stringify(error.response.data.emi));
            console.error('Error logging in:', error);
        }
    };

    console.log(error);

    return (
       <div className="login-bg">
            <div className="login-container">
                <h2>Login</h2>

                <form onSubmit={handleLogin} className='form-login'>
                    <div className={error === '"Email not found"' || (email === '' && error) ? "form-group-login error" : "form-group-login"}>
                        <label>Email:</label>
                        <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className={error === '"Password is incorrect"' || (password === '' && error) ? "form-group-login error" : "form-group-login"}>
                        <label>Password:</label>
                        <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    {error && <p className="error-message-login">{error}</p>}

                    <button type="submit" className='button-login'>Login</button>

                    <p className="auth-link-login">
                        Don't have an account?{" "}
                        <Link to="/signup">Sign Up</Link>
                    </p>
                </form>
            </div>
        </div>

    );
}

export default Login;