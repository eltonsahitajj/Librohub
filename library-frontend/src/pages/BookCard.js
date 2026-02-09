import React from 'react';

// NDRYSHIMI: Shtova onLoan dhe onBuy që të përshtaten me Dashboard.js
const BookCard = ({ book, isAdmin, onLoan, onBuy }) => { 
    const cardStyle = { 
        background: '#111', 
        borderRadius: '15px', 
        border: '1px solid #222', 
        overflow: 'hidden', 
        transition: '0.3s' 
    };
    
    const imgStyle = { 
        height: '200px', 
        backgroundSize: 'cover', 
        backgroundPosition: 'center', 
        backgroundImage: `url(${book.imageUrl || 'https://via.placeholder.com/300x400?text=Libri'})` 
    };

    return (
        <div style={cardStyle}>
            <div style={imgStyle}></div>
            <div style={{ padding: '15px' }}>
                <h3 style={{ margin: '0 0 5px 0', fontSize: '16px', color: '#fff' }}>{book.title}</h3>
                <p style={{ color: '#888', fontSize: '12px', margin: '0 0 10px 0' }}>{book.author}</p>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <span style={{ color: '#e94560', fontWeight: 'bold', fontSize: '18px' }}>{book.price} €</span>
                </div>

                {!isAdmin && (
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <button 
                            onClick={() => onBuy(book)} // U ndryshua nga addToCart në onBuy
                            style={{ flex: 1, background: '#fff', border: 'none', borderRadius: '8px', padding: '8px', cursor: 'pointer', fontWeight: 'bold' }}
                        >
                            🛒 Blej
                        </button>
                        <button 
                            onClick={() => onLoan(book)} 
                            style={{ flex: 1, background: 'transparent', border: '1px solid #e94560', color: '#e94560', borderRadius: '8px', padding: '8px', cursor: 'pointer', fontWeight: 'bold' }}
                        >
                            🤝 Huazo
                        </button>
                    </div>
                )}

                {isAdmin && (
                    <p style={{ color: '#555', fontSize: '11px', textAlign: 'center', margin: 0 }}>Pamje Admini</p>
                )}
            </div>
        </div>
    );
};

export default BookCard;