import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { UserContext } from '../App';

import './Navbar.css';
import profileIcon from '../images/user-image-with-black-background.png';

const Navbar = () => {
    const { user } = useContext(UserContext);
    const logout = () => {
        localStorage.removeItem('user');
        window.location.reload();
    }

    return (
        <nav className={`navbar ${user.isAdmin ? "admin-navbar" : "customer-navbar"}`}>
            {/* LEFT */}
            <div className="nav-left">
            <h3 className="nav-title">BLACKLEG GYM</h3>
            </div>

            {/* CENTER */}
            <div className="nav-center">
            {!user.isAdmin && (
                <>
                <Link to="/store" className="nav-link">All Products</Link>
                <Link to="/store/Equipment" className="nav-link">Equipments</Link>
                <Link to="/store/Drink" className="nav-link">Drinks</Link>
                </>
            )}

            {user.isAdmin && (
                <>
                <Link to="/admin" className="nav-link">Dashboard</Link>
                <Link to="/orders" className="nav-link">Orders</Link>
                <Link to="/inventory" className="nav-link">Inventory</Link>
                </>
            )}
            </div>

            {/* RIGHT */}
            <div className="nav-right">
            {!user.isAdmin && (
                <Link to="/store/profile" className="nav-profile">
                <img src={profileIcon} alt="Profile" />
                <span>Profile</span>
                </Link>
            )}

            <button className="nav-logout" onClick={logout}>
                Logout
            </button>
            </div>
        </nav>
    );

}

export default Navbar;