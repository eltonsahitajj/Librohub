import React from 'react';
import { FaShoppingCart } from 'react-icons/fa'; // Ikona për shportën

const Header = ({ user, setSearchTerm, handleLogout, cartCount, setActiveTab }) => {
    const headerStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', gap: '20px' };
    const searchBarStyles = { flex: 1, maxWidth: '500px', padding: '12px 20px', background: '#111', border: '1px solid #333', borderRadius: '12px', color: '#fff', outline: 'none' };
    const userCard = { display: 'flex', alignItems: 'center', gap: '12px', background: '#111', padding: '8px 15px', borderRadius: '12px', border: '1px solid #222' };
    const avatar = { width: '35px', height: '35px', background: '#e94560', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' };
    const logoutBtn = { background: 'rgba(233, 69, 96, 0.1)', color: '#ff4d4d', border: '1px solid #ff4d4d', padding: '8px 15px', borderRadius: '10px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' };
    
    // Stili i ri për shportën
    const cartIconContainer = { 
        position: 'relative', 
        cursor: 'pointer', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '10px',
        background: '#111',
        borderRadius: '12px',
        border: '1px solid #222',
        transition: '0.3s'
    };

    const badgeStyle = { 
        position: 'absolute', 
        top: '-5px', 
        right: '-5px', 
        background: '#e94560', 
        color: '#fff', 
        fontSize: '11px', 
        borderRadius: '50%', 
        padding: '2px 7px', 
        fontWeight: 'bold',
        boxShadow: '0 0 10px rgba(233, 69, 96, 0.5)'
    };

    return (
        <header style={headerStyle}>
            <input 
                type="text" 
                placeholder="Kërko libra, autorë..." 
                style={searchBarStyles} 
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                
                {/* IKONA E SHPORTËS - Shfaqet vetëm për përdoruesit, jo adminin (opsionale) */}
                {user?.role !== 'admin' && (
                    <div 
                        style={cartIconContainer} 
                        onClick={() => setActiveTab('payment')}
                        title="Shko te Pagesa"
                    >
                        <FaShoppingCart size={20} color="#fff" />
                        {cartCount > 0 && (
                            <div style={badgeStyle}>{cartCount}</div>
                        )}
                    </div>
                )}

                <button onClick={handleLogout} style={logoutBtn}>🚪 Dil</button>
                
                <div style={userCard}>
                    <div style={avatar}>{user?.username ? user.username[0].toUpperCase() : 'U'}</div>
                    <div style={{fontWeight: 'bold', fontSize: '13px', lineHeight: '1.2'}}>
                        {user?.username} <br/>
                        <span style={{color: '#e94560', fontSize: '10px'}}>{user?.role}</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;