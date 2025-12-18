import { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

import './Signup.css';

const Signup = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [surname, setSurname] = useState('');
    const [firstName, setFirstName] = useState('');
    const [age, setAge] = useState('');
    const [address, setAddress] = useState('');
    const [contactNumber, setContactNumber] = useState('');
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);

    const changeValue = (state, value) => {
        if (state === 'email') setEmail(value);
        if (state === 'password') setPassword(value);
        if (state === 'surname') setSurname(value);
        if (state === 'firstName') setFirstName(value);
        if (state === 'age') setAge(value);
        if (state === 'address') setAddress(value);
        if (state === 'contactNumber') setContactNumber(value);
        setSuccess(null);
    }

    const handleSignup = async (e) => {
        e.preventDefault();

        if (!email || !password || !surname || !firstName || !age || !address || !contactNumber) {
            setError('All fields are required');
            return;
        }

        try {
            const response = await axios.post('http://localhost:3001/signup', {
                email: email,
                password: password,
                surname: surname,
                firstName: firstName,
                age: age,
                address: address,
                contactNumber: contactNumber
            });
            setEmail('');
            setPassword('');
            setSurname('');
            setFirstName('');
            setAge('');
            setAddress('');
            setContactNumber('');
            setError(null);
            setSuccess('Account created successfully! 💪');
        } catch (error) {
            setError('Email Already Exists');
            console.error('Error signing up:', error);
        }
    }

    return (
        <div className="signup-bg">
        <div className="signup-container">
            <h3>Signup</h3>
            <form onSubmit={handleSignup} className='form-signup'>
                <div className='form-group-container-signup'>
                <div className={(email === '' && error) || error === 'Email Already Exists' ? 'form-group-signup error' : 'form-group-signup'}>
                    <label>Email:</label><br />
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => changeValue('email', e.target.value)}
                    />
                </div>
                <div className={password === '' && error === 'All fields are required' ? 'form-group-signup error' : 'form-group-signup'}>
                    <label>Password:</label><br />
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => changeValue('password', e.target.value)}
                    />
                </div>
                <div className={surname === '' && error === 'All fields are required' ? 'form-group-signup error' : 'form-group-signup'}>
                    <label>Surname:</label><br />
                    <input
                        type="text"
                        value={surname}
                        onChange={(e) => changeValue('surname', e.target.value)}
                    />
                </div>
                <div className={firstName === '' && error === 'All fields are required' ? 'form-group-signup error' : 'form-group-signup'}>
                    <label>Firstname:</label><br />
                    <input
                        type="text"
                        value={firstName}
                        onChange={(e) => changeValue('firstName', e.target.value)}
                    />
                </div>
                <div className={age === '' && error === 'All fields are required' ? 'form-group-signup error' : 'form-group-signup'}>
                    <label>Age:</label><br />
                    <input
                        type="number"
                        value={age}
                        onChange={(e) => changeValue('age', e.target.value)}
                    />
                </div>
                <div className={address === '' && error === 'All fields are required' ? 'form-group-signup error' : 'form-group-signup'}>
                    <label>Address:</label><br />
                    <input
                        type="text"
                        value={address}
                        onChange={(e) => changeValue('address', e.target.value)}
                    />
                </div>
                <div className={contactNumber === '' && error === 'All fields are required' ? 'form-group-signup error' : 'form-group-signup'}>
                    <label>Contact Number:</label><br />
                    <input
                        type="number"
                        value={contactNumber}
                        onChange={(e) => changeValue('contactNumber', e.target.value)}
                    />
                </div>
                </div>
                {error && <p className="error-message-signup">{error}</p>}
                {success && <p className="success-message">{success}</p>}
                <button type="submit" className='button-signup'>Signup</button>
                <p className="auth-link-signup">
                    Already have an account?{" "}
                    <Link to="/">Login</Link>
                </p>
            </form>
        </div>
        </div>
    );
}

export default Signup;