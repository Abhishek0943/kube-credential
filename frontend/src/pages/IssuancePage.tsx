import { useState, FormEvent } from 'react';
import { FiFilePlus, FiCheckCircle, FiXCircle, FiFile } from 'react-icons/fi';
import { issueCredential, IssuanceResult } from '../services/api';

function IssuancePage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [type, setType] = useState('certificate');
    const [dataField, setDataField] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<IssuanceResult | null>(null);
    const [error, setError] = useState('');

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true); setResult(null); setError('');
        try {
            let dataObj: Record<string, string> = {};
            if (dataField.trim()) {
                try { dataObj = JSON.parse(dataField); }
                catch { setError('Data field must be valid JSON (e.g., {"course": "K8s 101"})'); setLoading(false); return; }
            }
            const res = await issueCredential({ name, email, type, data: dataObj });
            setResult(res);
        } catch { setError('Failed to connect to the Issuance Service. Please ensure it is running.'); }
        finally { setLoading(false); }
    };

    return (
        <div>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: 8, color: '#ffffff' }}>Issue Credential</h2>
            <p style={{ color: '#aaaaaa', fontSize: '0.95rem', maxWidth: 600, marginBottom: 32 }}>Create and issue a new digital credential. Each credential is unique and tracked by the issuing worker.</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignItems: 'start' }}>
                {/* Form Card */}
                <div style={{ background: '#111111', border: '1px solid #2a2a2a', borderRadius: 12, padding: 24 }}>
                    <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: '#666666', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 20 }}>Credential Details</h3>
                    <form onSubmit={handleSubmit} id="issuance-form">
                        <div style={{ marginBottom: 16 }}>
                            <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 500, color: '#aaaaaa', marginBottom: 6 }} htmlFor="name">Full Name</label>
                            <input style={{ width: '100%', padding: '10px 14px', background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 6, color: '#ffffff', fontFamily: 'inherit', fontSize: '0.9375rem', outline: 'none', boxSizing: 'border-box' }} id="name" type="text" value={name} onChange={e => setName(e.target.value)} placeholder="e.g., John Doe" required />
                        </div>
                        <div style={{ marginBottom: 16 }}>
                            <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 500, color: '#aaaaaa', marginBottom: 6 }} htmlFor="email">Email Address</label>
                            <input style={{ width: '100%', padding: '10px 14px', background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 6, color: '#ffffff', fontFamily: 'inherit', fontSize: '0.9375rem', outline: 'none', boxSizing: 'border-box' }} id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="e.g., john@example.com" required />
                        </div>
                        <div style={{ marginBottom: 16 }}>
                            <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 500, color: '#aaaaaa', marginBottom: 6 }} htmlFor="type">Credential Type</label>
                            <select style={{ width: '100%', padding: '10px 14px', background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 6, color: '#ffffff', fontFamily: 'inherit', fontSize: '0.9375rem', outline: 'none', cursor: 'pointer', boxSizing: 'border-box' }} id="type" value={type} onChange={e => setType(e.target.value)}>
                                <option value="certificate">Certificate</option>
                                <option value="diploma">Diploma</option>
                                <option value="badge">Badge</option>
                                <option value="license">License</option>
                                <option value="award">Award</option>
                            </select>
                        </div>
                        <div style={{ marginBottom: 16 }}>
                            <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 500, color: '#aaaaaa', marginBottom: 6 }} htmlFor="data">Additional Data (JSON, optional)</label>
                            <textarea style={{ width: '100%', padding: '10px 14px', background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 6, color: '#ffffff', fontFamily: 'inherit', fontSize: '0.9375rem', outline: 'none', resize: 'vertical', minHeight: 80, boxSizing: 'border-box' }} id="data" value={dataField} onChange={e => setDataField(e.target.value)} placeholder='{"course": "Kubernetes 101", "grade": "A+"}' rows={3} />
                        </div>
                        <button type="submit" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, width: '100%', padding: '12px 24px', border: '1px solid #444444', borderRadius: 6, fontFamily: 'inherit', fontSize: '0.9375rem', fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer', marginTop: 8, background: '#ffffff', color: '#000000', opacity: loading ? 0.5 : 1 }} disabled={loading} id="issue-btn">
                            {loading ? 'Issuing...' : <><FiFilePlus size={18} /> Issue Credential</>}
                        </button>
                    </form>
                </div>

                {/* Result Card */}
                <div style={{ background: '#111111', border: '1px solid #2a2a2a', borderRadius: 12, padding: 24 }}>
                    <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: '#666666', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 20 }}>Result</h3>

                    {!result && !error && (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', textAlign: 'center', color: '#666666' }}>
                            <FiFile size={48} opacity={0.3} />
                            <p style={{ marginTop: 12, fontSize: '0.875rem' }}>Submit the form to issue a credential</p>
                        </div>
                    )}

                    {error && (
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '14px 16px', borderRadius: 6, fontSize: '0.875rem', marginBottom: 16, background: '#1a1a1a', border: '1px solid #444444', color: '#999999' }} id="issuance-error">
                            <FiXCircle size={20} style={{ flexShrink: 0, marginTop: 1 }} />
                            <span>{error}</span>
                        </div>
                    )}

                    {result && (
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '14px 16px', borderRadius: 6, fontSize: '0.875rem', marginBottom: 16, background: '#1a1a1a', border: '1px solid #444444', color: result.success ? '#ffffff' : '#999999' }} id="issuance-result">
                            {result.success ? <FiCheckCircle size={20} style={{ flexShrink: 0, marginTop: 1 }} /> : <FiXCircle size={20} style={{ flexShrink: 0, marginTop: 1 }} />}
                            <span>{result.message}</span>
                        </div>
                    )}

                    {result?.credential && (
                        <div style={{ marginTop: 16, borderTop: '1px solid #2a2a2a', paddingTop: 16 }} id="credential-details">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #2a2a2a' }}>
                                <span style={{ fontSize: '0.8125rem', color: '#666666', fontWeight: 500 }}>Credential ID</span>
                                <span style={{ fontSize: '0.75rem', color: '#cccccc', fontFamily: "'SF Mono', 'Fira Code', monospace", textAlign: 'right', maxWidth: '60%', wordBreak: 'break-all' }}>{result.credential.id}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #2a2a2a' }}>
                                <span style={{ fontSize: '0.8125rem', color: '#666666', fontWeight: 500 }}>Hash</span>
                                <span style={{ fontSize: '0.6875rem', color: '#cccccc', fontFamily: "'SF Mono', 'Fira Code', monospace", textAlign: 'right', maxWidth: '60%', wordBreak: 'break-all' }}>{result.credential.credentialHash}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #2a2a2a' }}>
                                <span style={{ fontSize: '0.8125rem', color: '#666666', fontWeight: 500 }}>Issued By</span>
                                <span style={{ background: '#1a1a1a', color: '#cccccc', border: '1px solid #333333', padding: '3px 10px', borderRadius: 100, fontSize: '0.75rem', fontWeight: 600 }}>{result.issuedBy}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #2a2a2a' }}>
                                <span style={{ fontSize: '0.8125rem', color: '#666666', fontWeight: 500 }}>Timestamp</span>
                                <span style={{ fontSize: '0.875rem', color: '#ffffff' }}>{result.timestamp && new Date(result.timestamp).toLocaleString()}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #2a2a2a' }}>
                                <span style={{ fontSize: '0.8125rem', color: '#666666', fontWeight: 500 }}>Name</span>
                                <span style={{ fontSize: '0.875rem', color: '#ffffff' }}>{result.credential.credential.name}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #2a2a2a' }}>
                                <span style={{ fontSize: '0.8125rem', color: '#666666', fontWeight: 500 }}>Email</span>
                                <span style={{ fontSize: '0.875rem', color: '#ffffff' }}>{result.credential.credential.email}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0' }}>
                                <span style={{ fontSize: '0.8125rem', color: '#666666', fontWeight: 500 }}>Type</span>
                                <span style={{ fontSize: '0.875rem', color: '#ffffff', textTransform: 'capitalize' }}>{result.credential.credential.type}</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default IssuancePage;
