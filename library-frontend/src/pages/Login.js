import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5001/api/auth/login', { email, password });
            
            // KJO ESHTE PJESA KYÇE:
            // Sigurohu që res.data.user përmban 'role': 'admin'
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));

            alert("Mirë se vini!");
            navigate('/dashboard');
        } catch (err) {
            alert("Email ose Password gabim!");
        }
    };

    const containerStyle = {
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#050505',
        color: '#fff',
        fontFamily: 'Arial, sans-serif'
    };

    const formStyle = {
        background: '#111',
        padding: '40px',
        borderRadius: '15px',
        border: '1px solid #222',
        width: '350px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
    };

    const inputStyle = {
        padding: '12px',
        borderRadius: '8px',
        border: '1px solid #333',
        background: '#000',
        color: '#fff',
        outline: 'none'
    };

    const btnStyle = {
        padding: '12px',
        background: '#e94560',
        color: '#fff',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: 'bold'
    };

    return (
        <div style={containerStyle}>
            <form style={formStyle} onSubmit={handleLogin}>
                <h2 style={{ textAlign: 'center', color: '#e94560' }}>LOG IN</h2>
                <input 
                    type="email" 
                    placeholder="Email" 
                    style={inputStyle} 
                    onChange={(e) => setEmail(e.target.value)} 
                    required 
                />
                <input 
                    type="password" 
                    placeholder="Password" 
                    style={inputStyle} 
                    onChange={(e) => setPassword(e.target.value)} 
                    required 
                />
                <button type="submit" style={btnStyle}>Hyr</button>
                <p style={{ fontSize: '12px', color: '#555', textAlign: 'center' }}>
                    Nuk keni llogari? <span style={{ color: '#e94560', cursor: 'pointer' }} onClick={() => navigate('/register')}>Regjistrohuni</span>
                </p>
            </form>
        </div>
    );
};

export default Login;