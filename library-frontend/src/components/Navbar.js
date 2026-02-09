import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 shadow-sm">
            <Link className="navbar-brand font-weight-bold" to="/dashboard">📚 LIB-SYS</Link>
            <div className="ms-auto d-flex align-items-center">
                <Link className="nav-link text-white me-3" to="/payment">Premium</Link>
                <span className="text-light me-3 small">| {user?.username} ({user?.role})</span>
                <button className="btn btn-outline-light btn-sm" onClick={logout}>Dil</button>
            </div>
        </nav>
    );
};

export default Navbar;