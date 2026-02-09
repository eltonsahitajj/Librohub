import React from 'react';

const ContactUs = () => {
    return (
        <div style={{ padding: '40px', background: '#111', borderRadius: '15px', color: '#fff', border: '1px solid #222' }}>
            <h1 style={{ color: '#e94560', marginBottom: '20px' }}>Na Kontaktoni</h1>
            <p style={{ color: '#aaa', marginBottom: '30px' }}>Keni pyetje? Na shkruani dhe do t'ju përgjigjemi sa më parë.</p>
            
            <form style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '500px' }}>
                <input placeholder="Emri i plotë" style={inputStyle} />
                <input placeholder="Email Adresa" type="email" style={inputStyle} />
                <textarea placeholder="Mesazhi juaj..." style={{ ...inputStyle, height: '120px', resize: 'none' }} />
                <button type="button" style={btnStyle} onClick={() => alert("Mesazhi u dërgua!")}>Dërgo Mesazhin</button>
            </form>

            <div style={{ marginTop: '40px', borderTop: '1px solid #222', paddingTop: '20px', color: '#555', fontSize: '14px' }}>
                <p>📍 Adresa: Rruga e Bibliotekës, Prishtinë</p>
                <p>📞 Tel: +383 44 123 456</p>
            </div>
        </div>
    );
};

const inputStyle = { padding: '12px', background: '#050505', border: '1px solid #333', color: '#fff', borderRadius: '8px', outline: 'none' };
const btnStyle = { background: '#e94560', color: '#fff', border: 'none', padding: '12px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' };

export default ContactUs;