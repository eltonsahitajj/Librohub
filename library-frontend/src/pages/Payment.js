import React, { useState } from 'react';
import { FaTruck, FaCreditCard, FaMoneyBillWave, FaCheckCircle, FaTrashAlt } from 'react-icons/fa';
import { jsPDF } from "jspdf"; // Sigurohu që ke bërë: npm install jspdf

const Payment = ({ cart, setCart, user }) => {
    const [method, setMethod] = useState('card');
    const [paid, setPaid] = useState(false);

    // FUNKSIONI PËR TË HEQUR LIBRIN NGA SHPORTA
    const removeFromCart = (index) => {
        const newCart = cart.filter((_, i) => i !== index);
        setCart(newCart);
    };

    // LLOGARITJET
    const subtotal = cart.reduce((sum, item) => sum + parseFloat(item.price || 0), 0);
    const shipping = cart.length > 0 ? 2.00 : 0; 
    const total = subtotal + shipping;

    // FUNKSIONI PËR PDF (E SHTUAR)
    const generatePDF = () => {
        const doc = new jsPDF();
        doc.setFontSize(22);
        doc.setTextColor(233, 69, 96);
        doc.text("LIBRARIA ONLINE - FATURA", 20, 20);
        
        doc.setFontSize(12);
        doc.setTextColor(0, 0, 0);
        doc.text(`Blerësi: ${user.username}`, 20, 40);
        doc.text(`Data: ${new Date().toLocaleDateString()}`, 20, 50);
        doc.line(20, 55, 190, 55);

        let y = 65;
        cart.forEach((item, i) => {
            doc.text(`${i + 1}. ${item.title}`, 20, y);
            doc.text(`${parseFloat(item.price).toFixed(2)} €`, 160, y);
            y += 10;
        });

        doc.line(20, y, 190, y);
        doc.text(`Nëntotali: ${subtotal.toFixed(2)} €`, 140, y + 10);
        doc.text(`Posta: ${shipping.toFixed(2)} €`, 140, y + 20);
        doc.setFontSize(16);
        doc.text(`TOTALI: ${total.toFixed(2)} €`, 140, y + 35);

        doc.save(`Fatura_${user.username}.pdf`);
    };

    const handlePayment = () => {
        if (cart.length === 0) return alert("Shporta juaj është boshe!");
        
        generatePDF(); // Shkarkon faturën
        setPaid(true);
        
        // Pastron shportën pas 2 sekondash
        setTimeout(() => {
            setCart([]);
        }, 2000);
    };

    if (paid) {
        return (
            <div style={successContainer}>
                <FaCheckCircle size={80} color="#e94560" />
                <h2 style={{ marginTop: '20px' }}>Pagesa u krye me sukses!</h2>
                <p>Faleminderit {user.username}, fatura juaj u shkarkua.</p>
                <button onClick={() => window.location.reload()} style={btnStyle}>Kthehu te Librat</button>
            </div>
        );
    }

    return (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '30px', padding: '10px' }}>
            
            {/* PJESA E MAJTË: LISTA E LIBRAVE DHE PAGESA */}
            <div>
                <div style={{ ...cardStyle, marginBottom: '20px' }}>
                    <h3 style={titleStyle}>Librat në shportën tuaj ({cart.length})</h3>
                    {cart.length === 0 ? (
                        <p style={{ color: '#888' }}>Shporta është boshe...</p>
                    ) : (
                        cart.map((item, index) => (
                            <div key={index} style={cartItem}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <img src={item.imageUrl || 'https://via.placeholder.com/40'} alt="book" style={miniImg} />
                                    <div>
                                        <div style={{ fontWeight: 'bold' }}>{item.title}</div>
                                        <div style={{ fontSize: '12px', color: '#888' }}>{item.author}</div>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <span style={{ fontWeight: 'bold' }}>{parseFloat(item.price).toFixed(2)} €</span>
                                    <FaTrashAlt 
                                        style={{ cursor: 'pointer', color: '#ff4d4d' }} 
                                        onClick={() => removeFromCart(index)} 
                                    />
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div style={cardStyle}>
                    <h3 style={titleStyle}>Zgjidhni mënyrën e pagesës</h3>
                    <div style={methodsGrid}>
                        <div onClick={() => setMethod('card')} style={methodCard(method === 'card')}>
                            <FaCreditCard size={25} />
                            <span>Kartelë</span>
                        </div>
                        <div onClick={() => setMethod('cash')} style={methodCard(method === 'cash')}>
                            <FaMoneyBillWave size={25} />
                            <span>Cash</span>
                        </div>
                    </div>

                    {method === 'card' && (
                        <div style={formStyle}>
                            <input style={inputStyle} placeholder="Numri i Kartelës" />
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <input style={inputStyle} placeholder="MM/YY" />
                                <input style={inputStyle} placeholder="CVV" />
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* PJESA E DJATHTË: PËRMBLEDHJA */}
            <div style={{ height: 'fit-content' }}>
                <div style={cardStyle}>
                    <h3 style={titleStyle}>Përmbledhja</h3>
                    <div style={receiptRow}>
                        <span>Librat:</span>
                        <span>{subtotal.toFixed(2)} €</span>
                    </div>
                    <div style={receiptRow}>
                        <span>Posta:</span>
                        <span>{shipping.toFixed(2)} €</span>
                    </div>
                    <hr style={{ border: '0.5px solid #222', margin: '15px 0' }} />
                    <div style={{ ...receiptRow, fontSize: '20px', fontWeight: 'bold', color: '#e94560' }}>
                        <span>TOTALI:</span>
                        <span>{total.toFixed(2)} €</span>
                    </div>

                    <button onClick={handlePayment} style={btnStyle} disabled={cart.length === 0}>
                        PAGUAJ DHE SHKARKO PDF
                    </button>
                </div>
            </div>
        </div>
    );
};

// STILE (Origjinalet e tua)
const cardStyle = { background: '#111', padding: '20px', borderRadius: '15px', border: '1px solid #222' };
const titleStyle = { margin: '0 0 15px 0', fontSize: '16px', color: '#fff', borderBottom: '1px solid #222', paddingBottom: '10px' };
const cartItem = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #050505' };
const miniImg = { width: '40px', height: '55px', objectFit: 'cover', borderRadius: '4px' };
const methodsGrid = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '15px' };
const methodCard = (active) => ({
    padding: '15px', background: active ? 'rgba(233, 69, 96, 0.1)' : '#050505',
    border: active ? '1px solid #e94560' : '1px solid #222',
    borderRadius: '10px', cursor: 'pointer', textAlign: 'center', display: 'flex', flexDirection: 'column', 
    alignItems: 'center', gap: '5px', transition: '0.2s', color: active ? '#e94560' : '#888', fontSize: '13px'
});
const inputStyle = { width: '100%', padding: '10px', background: '#050505', border: '1px solid #333', color: '#fff', borderRadius: '8px', marginBottom: '8px', outline: 'none' };
const receiptRow = { display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '14px' };
const btnStyle = { width: '100%', background: '#e94560', color: '#fff', border: 'none', padding: '12px', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' };
const successContainer = { textAlign: 'center', padding: '50px', background: '#111', borderRadius: '20px', border: '1px solid #e94560' };
const formStyle = { marginTop: '5px' };

export default Payment;