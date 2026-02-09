import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import BookCard from './BookCard';
import AdminTable from './AdminTable';
import AboutUs from './AboutUs';
import ContactUs from './ContactUs';
import Payment from './Payment';

const Dashboard = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('books');
    const [dataList, setDataList] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [editId, setEditId] = useState(null);
    const [formData, setFormData] = useState({});
    const [cart, setCart] = useState([]);

    const user = JSON.parse(localStorage.getItem('user')) || {};
    const token = localStorage.getItem('token');
    const isAdmin = user?.role === 'admin';

    const authAxios = axios.create({
        baseURL: 'http://localhost:5001/api',
        headers: { Authorization: `Bearer ${token}` }
    });

    useEffect(() => {
        if (!token) {
            navigate('/');
            return;
        }
        const dbTabs = ['books', 'users', 'loans', 'logs'];
        if (dbTabs.includes(activeTab)) {
            fetchData();
        }
    }, [activeTab, token, navigate]);

    const fetchData = async () => {
        try {
            let url = `/${activeTab}`;
            if (activeTab === 'users') url = '/auth/users';
            const res = await authAxios.get(url);
            setDataList(Array.isArray(res.data) ? res.data : []);
        } catch (err) { 
            console.error("Fetch Error:", err);
            setDataList([]); 
        }
    };

    const handleLoan = async (book) => {
        const days = prompt("Për sa ditë dëshironi ta huazoni?", "7");
        if (!days) return;
        try {
            await authAxios.post('/loans', { 
                bookTitle: book.title, 
                username: user.username, 
                days: days 
            });
            await authAxios.post('/logs', { 
                user: user.username,
                action: "HUAZIM", 
                details: `${user.username} huazoi "${book.title}" për ${days} ditë.`, 
                date: new Date() 
            });
            alert("Libri u huazua me sukses!");
            if (activeTab === 'loans') fetchData();
        } catch (err) { alert("Gabim gjatë huazimit!"); }
    };

    const handleBuy = (book) => {
        setCart([...cart, book]);
        alert(`${book.title} u shtua në shportë!`);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            let url = activeTab === 'users' ? `/auth/users` : `/${activeTab}`;
            const payload = { ...formData };
            if (activeTab === 'books') {
                payload.price = parseFloat(payload.price);
            }
            if (editId) {
                await authAxios.put(`${url}/${editId}`, payload);
            } else {
                await authAxios.post(url, payload);
            }
            setShowModal(false);
            setEditId(null);
            setFormData({});
            fetchData();
        } catch (err) { 
            alert("Veprimi dështoi! Kontrollo nëse të dhënat janë të sakta."); 
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("A jeni i sigurt që dëshironi ta fshini këtë rekord?")) return;
        try {
            let url = activeTab === 'users' ? `/auth/users/${id}` : `/${activeTab}/${id}`;
            await authAxios.delete(url);
            fetchData();
        } catch (err) { alert("Fshirja dështoi!"); }
    };

    const filteredData = dataList.filter(item => {
        const target = (item.username || item.title || item.bookTitle || "").toLowerCase();
        return target.includes(searchTerm.toLowerCase());
    });

    const renderContent = () => {
        switch (activeTab) {
            case 'about': return <AboutUs />;
            case 'categories': 
            return <AdminTable data={filteredData} activeTab={activeTab} setShowModal={setShowModal} setEditId={setEditId} setFormData={setFormData} handleDelete={handleDelete} />;
            case 'contact': return <ContactUs />;
            case 'payment': 
                return <Payment cart={cart} setCart={setCart} user={user} authAxios={authAxios} />;
            case 'books':
                if (isAdmin) {
                    return <AdminTable data={filteredData} activeTab={activeTab} setShowModal={setShowModal} setEditId={setEditId} setFormData={setFormData} handleDelete={handleDelete} />;
                }
                return (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '25px' }}>
                        {filteredData.map((book, i) => (
                            <BookCard key={book.id || i} book={book} isAdmin={isAdmin} onLoan={() => handleLoan(book)} onBuy={() => handleBuy(book)} />
                        ))}
                    </div>
                );
            default:
                return <AdminTable data={filteredData} activeTab={activeTab} setShowModal={setShowModal} setEditId={setEditId} setFormData={setFormData} handleDelete={handleDelete} />;
        }
    };

    return (
        <div style={{ display: 'flex', width: '100vw', height: '100vh', background: '#000', color: '#fff', overflow: 'hidden' }}>
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} isAdmin={isAdmin} cartCount={cart.length} />
            
            <div style={{ flex: 1, padding: '30px', overflowY: 'auto', background: '#050505', position: 'relative' }}>
                <Header 
                    user={user} 
                    setSearchTerm={setSearchTerm} 
                    cartCount={cart.length}
                    setActiveTab={setActiveTab}
                    handleLogout={() => { localStorage.clear(); navigate('/'); }} 
                />
                
                <div style={{ marginTop: '20px', paddingBottom: '50px' }}>
                    {renderContent()}
                </div>
            </div>

            {showModal && (
                <div style={modalOverlay}>
                    <div style={modalContent}>
                        <h3 style={{ color: '#e94560', marginTop: 0 }}>{editId ? 'Edito' : 'Shto'} {activeTab.toUpperCase()}</h3>
                        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            {activeTab === 'users' ? (
                                <>
                                    <input style={inputStyle} placeholder="Username" value={formData.username || ''} onChange={e => setFormData({...formData, username: e.target.value})} required />
                                    <input style={inputStyle} placeholder="Email" type="email" value={formData.email || ''} onChange={e => setFormData({...formData, email: e.target.value})} required />
                                    {!editId && <input style={inputStyle} placeholder="Password" type="password" onChange={e => setFormData({...formData, password: e.target.value})} required />}
                                    <select style={inputStyle} value={formData.role || 'user'} onChange={e => setFormData({...formData, role: e.target.value})}>
                                        <option value="user">User</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                </>
                            ) : (
                                <>
                                    <input style={inputStyle} placeholder="Titulli i Librit" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} required />
                                    <input style={inputStyle} placeholder="Autori" value={formData.author || ''} onChange={e => setFormData({...formData, author: e.target.value})} required />
                                    <input style={inputStyle} placeholder="Çmimi (€)" type="number" step="0.01" value={formData.price || ''} onChange={e => setFormData({...formData, price: e.target.value})} required />
                                    <input style={inputStyle} placeholder="URL e Imazhit" value={formData.imageUrl || ''} onChange={e => setFormData({...formData, imageUrl: e.target.value})} />
                                </>
                            )}
                            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                                <button type="submit" style={saveBtn}>Konfirmo</button>
                                <button type="button" onClick={() => {setShowModal(false); setEditId(null); setFormData({});}} style={cancelBtn}>Anulo</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

// STILE TË DASHBOARD-IT (QË MOS TË HUMBASIN)
const modalOverlay = { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 };
const modalContent = { background: '#111', padding: '30px', borderRadius: '15px', width: '400px', border: '1px solid #e94560' };
const inputStyle = { padding: '12px', background: '#000', border: '1px solid #333', color: '#fff', borderRadius: '8px', outline: 'none' };
const saveBtn = { flex: 1, background: '#e94560', color: '#fff', border: 'none', padding: '12px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' };
const cancelBtn = { flex: 1, background: '#333', color: '#fff', border: 'none', padding: '12px', borderRadius: '8px', cursor: 'pointer' };

export default Dashboard;