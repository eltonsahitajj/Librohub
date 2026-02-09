import React from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable'; // Importo direkt autoTable

const AdminTable = ({ data, activeTab, setShowModal, setEditId, setFormData, handleDelete }) => {
    
    const downloadPDF = () => {
        const doc = new jsPDF();
        doc.setFontSize(18);
        doc.text(`LibroHub - Raporti i ${activeTab.toUpperCase()}`, 14, 20);
        doc.setFontSize(10);
        doc.text(`Gjeneruar më: ${new Date().toLocaleString()}`, 14, 28);

        // Përcaktimi i kolonave
        let headers = [["ID", "Përshkrimi", "Informacione Shtesë"]];
        let body = data.map(item => [
            item.id || item._id || "-",
            item.username || item.title || item.bookTitle || "N/A",
            item.email || item.role || item.status || item.details || "---"
        ]);

        // NDRYSHIMI KRYESOR KETU:
        // Në vend të doc.autoTable(...), përdorim funksionin autoTable direkt
        autoTable(doc, {
            head: headers,
            body: body,
            startY: 35,
            theme: 'striped',
            headStyles: { fillColor: [233, 69, 96] },
            styles: { fontSize: 9 }
        });

        doc.save(`Raport_${activeTab}_${Date.now()}.pdf`);
    };

    return (
        <div style={{ background: '#111', padding: '25px', borderRadius: '15px', border: '1px solid #222' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div>
                    <h2 style={{ textTransform: 'capitalize', margin: 0, color: '#e94560' }}>Menaxhimi i {activeTab}</h2>
                    <p style={{ fontSize: '12px', color: '#555', margin: '5px 0 0 0' }}>Totali: {data.length} regjistrime</p>
                </div>
                
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={downloadPDF} style={btnPDF}>📄 Shkarko PDF</button>
                    
                    {activeTab !== 'logs' && activeTab !== 'loans' && (
                        <button onClick={() => { setEditId(null); setFormData({}); setShowModal(true); }} style={btnAdd}>
                            + Shto {activeTab.slice(0, -1)}
                        </button>
                    )}
                </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', color: '#fff' }}>
                    <thead>
                        <tr style={{ borderBottom: '2px solid #222', color: '#e94560', textAlign: 'left' }}>
                            <th style={thStyle}>Përshkrimi / Emri</th>
                            <th style={thStyle}>Info / Status / Rol</th>
                            {activeTab !== 'logs' && <th style={{ ...thStyle, textAlign: 'right' }}>Veprimet</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {data.length > 0 ? (
                            data.map((item, index) => (
                                <tr key={item.id || item._id || index} style={trStyle}>
                                    <td style={tdStyle}>
                                        <div style={{ fontWeight: 'bold' }}>{item.username || item.title || item.bookTitle}</div>
                                        <div style={{ fontSize: '10px', color: '#444' }}>ID: {item.id || item._id}</div>
                                    </td>
                                    <td style={tdStyle}>
                                        <span style={statusBadge(item.status || item.role)}>
                                            {item.email || item.role || item.status || item.details || "---"}
                                        </span>
                                    </td>
                                    
                                    {activeTab !== 'logs' && (
                                        <td style={{ ...tdStyle, textAlign: 'right' }}>
                                            <button 
                                                onClick={() => { setEditId(item.id || item._id); setFormData(item); setShowModal(true); }} 
                                                style={{ color: '#f1c40f', background: 'none', border: 'none', cursor: 'pointer', marginRight: '15px', fontWeight: 'bold' }}
                                            >
                                                EDITO
                                            </button>
                                            <button 
                                                onClick={() => handleDelete(item.id || item._id)} 
                                                style={{ color: '#e74c3c', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
                                            >
                                                FSHIJ
                                            </button>
                                        </td>
                                    )}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="3" style={{ textAlign: 'center', padding: '30px', color: '#444' }}>Nuk u gjet asnjë e dhënë për {activeTab}.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// ... stilet mbeten njesoj ...
const thStyle = { padding: '15px 12px', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px' };
const tdStyle = { padding: '15px 12px', fontSize: '14px', verticalAlign: 'middle' };
const trStyle = { borderBottom: '1px solid #1a1a1a', transition: '0.2s' };
const btnPDF = { background: '#3498db', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' };
const btnAdd = { background: '#27ae60', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' };

const statusBadge = (status) => {
    let color = '#aaa';
    if (status === 'admin' || status === 'Aktiv') color = '#e94560';
    if (status === 'user' || status === 'I Kthyer') color = '#3498db';
    return {
        padding: '4px 8px',
        borderRadius: '4px',
        fontSize: '12px',
        background: 'rgba(255,255,255,0.05)',
        color: color,
        border: `1px solid ${color}33`
    };
};

export default AdminTable;