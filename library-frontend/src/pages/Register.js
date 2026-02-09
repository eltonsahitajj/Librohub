import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Roli tani trajtohet në backend bazuar në email
            await axios.post('http://localhost:5001/api/auth/register', formData);
            alert("U regjistruat me sukses!");
            navigate('/');
        } catch (err) {
            alert("Gabim gjatë regjistrimit: " + (err.response?.data?.message || "Serveri nuk përgjigjet"));
        }
    };

    return (
        <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
            <div className="card shadow-lg p-4 border-0" style={{ width: '400px', borderRadius: '15px' }}>
                <h3 className="text-center font-weight-bold mb-4">Regjistrimi</h3>
                <form onSubmit={handleSubmit}>
                    <input type="text" placeholder="Username" className="form-control mb-3" onChange={e => setFormData({...formData, username: e.target.value})} required />
                    <input type="email" placeholder="Email" className="form-control mb-3" onChange={e => setFormData({...formData, email: e.target.value})} required />
                    <input type="password" placeholder="Fjalëkalimi" className="form-control mb-3" onChange={e => setFormData({...formData, password: e.target.value})} required />
                    <button type="submit" className="btn btn-primary w-100 py-2 fw-bold">Krijo Llogarinë</button>
                </form>
                <p className="text-center mt-3 small">Keni llogari? <Link to="/">Login</Link></p>
            </div>
        </div>
    );
};

export default Register;