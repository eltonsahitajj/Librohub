import React from 'react';

const AboutUs = () => {
    return (
        <div style={{ padding: '40px', background: '#111', borderRadius: '15px', color: '#fff', border: '1px solid #222' }}>
            <h1 style={{ color: '#e94560', marginBottom: '20px' }}>Rreth LibroHub</h1>
            <p style={{ lineHeight: '1.6', color: '#aaa' }}>
                LibroHub është një sistem modern i menaxhimit të bibliotekave, i krijuar për të lehtësuar 
                qasjen në dije. Platforma jonë mundëson huazimin e librave fizikë dhe blerjen e titujve 
                më të fundit me një klikim.
            </p>
            <div style={{ marginTop: '30px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div style={statBox}>
                    <h2 style={{ color: '#e94560' }}>5000+</h2>
                    <p>Libra Fizikë</p>
                </div>
                <div style={statBox}>
                    <h2 style={{ color: '#e94560' }}>1200+</h2>
                    <p>Lexues Aktivë</p>
                </div>
            </div>
        </div>
    );
};

const statBox = { background: '#050505', padding: '20px', borderRadius: '10px', textAlign: 'center', border: '1px solid #333' };

export default AboutUs;