import React from 'react';

const Sidebar = ({ activeTab, setActiveTab, isAdmin, cartCount }) => {
    const btnStyle = (tab) => ({
        width: '100%', 
        padding: '12px 15px', 
        textAlign: 'left', 
        background: activeTab === tab ? '#e94560' : 'none',
        color: activeTab === tab ? '#fff' : '#aaa', 
        border: 'none', 
        cursor: 'pointer', 
        borderRadius: '10px', 
        marginBottom: '5px',
        transition: '0.3s',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        fontSize: '14px'
    });

    return (
        <div style={{ width: '260px', background: '#0a0a0a', padding: '20px', borderRight: '1px solid #222', display: 'flex', flexDirection: 'column' }}>
            <div style={{ marginBottom: '40px' }}>
                <h2 style={{ color: '#e94560', margin: 0, letterSpacing: '1px' }}>LIBROHUB</h2>
                <p style={{ fontSize: '10px', color: '#444', fontWeight: 'bold' }}>LIBRARY SYSTEM v2.5</p>
            </div>

            {/* SEKSIONI KRYESOR */}
            <button onClick={() => setActiveTab('books')} style={btnStyle('books')}><span>📚</span> Librat</button>
            <button onClick={() => setActiveTab('about')} style={btnStyle('about')}><span>ℹ️</span> About Us</button>
            <button onClick={() => setActiveTab('contact')} style={btnStyle('contact')}><span>📞</span> Contact</button>
            
            {/* SEKSIONI I PËRDORUESIT (SHPORTA DHE PAGESA) */}
            {!isAdmin && cartCount > 0 && (
                <button onClick={() => setActiveTab('payment')} style={{ ...btnStyle('payment'), background: '#27ae60', color: '#fff', marginTop: '10px' }}>
                    <span>🛒</span> Shporta ({cartCount})
                </button>
            )}

            {/* SEKSIONI I ADMINIT */}
            {isAdmin && (
                <>
                    <div style={{ fontSize: '11px', color: '#555', marginTop: '25px', marginBottom: '10px', fontWeight: 'bold', textTransform: 'uppercase', paddingLeft: '10px' }}>
                        Management
                    </div>
                    <button onClick={() => setActiveTab('users')} style={btnStyle('users')}><span>👥</span> Përdoruesit</button>
                    <button onClick={() => setActiveTab('loans')} style={btnStyle('loans')}><span>🤝</span> Huazimet</button>
                    <button onClick={() => setActiveTab('logs')} style={btnStyle('logs')}><span>📜</span> Logs (Blerjet)</button>
                    <button onClick={() => setActiveTab('categories')} style={btnStyle('categories')}><span>📂</span> Kategoritë</button>
                </>
            )}

            {/* INFO NË FUND (Opsionale) */}
            <div style={{ marginTop: 'auto', padding: '10px', fontSize: '11px', color: '#333', textAlign: 'center' }}>
                © 2026 LibroHub Project
            </div>
        </div>
    );
};

export default Sidebar;