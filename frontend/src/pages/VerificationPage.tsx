import { useState, FormEvent } from 'react';
import { FiCheckCircle, FiXCircle, FiCreditCard, FiFile } from 'react-icons/fi';
import { verifyCredential, VerificationResult } from '../services/api';

function VerificationPage() {
    const [mode, setMode] = useState<'id' | 'payload'>('id');
    const [credentialId, setCredentialId] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [type, setType] = useState('certificate');
    const [dataField, setDataField] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<VerificationResult | null>(null);
    const [error, setError] = useState('');

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true); setResult(null); setError('');
        try {
            let payload;
            if (mode === 'id') {
                if (!credentialId.trim()) { setError('Please enter a Credential ID.'); setLoading(false); return; }
                payload = { credentialId: credentialId.trim() };
            } else {
                let dataObj: Record<string, string> = {};
                if (dataField.trim()) {
                    try { dataObj = JSON.parse(dataField); }
                    catch { setError('Data field must be valid JSON.'); setLoading(false); return; }
                }
                payload = { name, email, type, data: dataObj };
            }
            const res = await verifyCredential(payload);
            setResult(res);
        } catch { setError('Failed to connect to the Verification Service. Please ensure it is running.'); }
        finally { setLoading(false); }
    };

    return (
        <div>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: 8, color: '#ffffff' }}>Verify Credential</h2>
            <p style={{ color: '#aaaaaa', fontSize: '0.95rem', maxWidth: 600, marginBottom: 32 }}>Check whether a credential has been issued. Verify by Credential ID or by the original payload.</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignItems: 'start' }}>
                {/* Form Card */}
                <div style={{ background: '#111111', border: '1px solid #2a2a2a', borderRadius: 12, padding: 24 }}>
                    <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: '#666666', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 20 }}>Verification Method</h3>

                    <div style={{ display: 'flex', gap: 8, marginBottom: 20, padding: 4, background: '#1a1a1a', borderRadius: 6 }}>
                        <button style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '8px 12px', border: 'none', borderRadius: 4, background: mode === 'id' ? '#222222' : 'transparent', color: mode === 'id' ? '#ffffff' : '#666666', fontFamily: 'inherit', fontSize: '0.8125rem', fontWeight: 500, cursor: 'pointer' }} onClick={() => setMode('id')} type="button" id="toggle-id">
                            <FiCreditCard size={14} /> By Credential ID
                        </button>
                        <button style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '8px 12px', border: 'none', borderRadius: 4, background: mode === 'payload' ? '#222222' : 'transparent', color: mode === 'payload' ? '#ffffff' : '#666666', fontFamily: 'inherit', fontSize: '0.8125rem', fontWeight: 500, cursor: 'pointer' }} onClick={() => setMode('payload')} type="button" id="toggle-payload">
                            <FiFile size={14} /> By Payload
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} id="verification-form">
                        {mode === 'id' ? (
                            <div style={{ marginBottom: 16 }}>
                                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 500, color: '#aaaaaa', marginBottom: 6 }} htmlFor="credential-id">Credential ID</label>
                                <input style={{ width: '100%', padding: '10px 14px', background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 6, color: '#ffffff', fontFamily: 'inherit', fontSize: '0.9375rem', outline: 'none', boxSizing: 'border-box' }} id="credential-id" type="text" value={credentialId} onChange={e => setCredentialId(e.target.value)} placeholder="e.g., a1b2c3d4-e5f6-7890-abcd-ef1234567890" required />
                            </div>
                        ) : (
                            <>
                                <div style={{ marginBottom: 16 }}>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 500, color: '#aaaaaa', marginBottom: 6 }} htmlFor="verify-name">Full Name</label>
                                    <input style={{ width: '100%', padding: '10px 14px', background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 6, color: '#ffffff', fontFamily: 'inherit', fontSize: '0.9375rem', outline: 'none', boxSizing: 'border-box' }} id="verify-name" type="text" value={name} onChange={e => setName(e.target.value)} placeholder="e.g., John Doe" required />
                                </div>
                                <div style={{ marginBottom: 16 }}>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 500, color: '#aaaaaa', marginBottom: 6 }} htmlFor="verify-email">Email Address</label>
                                    <input style={{ width: '100%', padding: '10px 14px', background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 6, color: '#ffffff', fontFamily: 'inherit', fontSize: '0.9375rem', outline: 'none', boxSizing: 'border-box' }} id="verify-email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="e.g., john@example.com" required />
                                </div>
                                <div style={{ marginBottom: 16 }}>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 500, color: '#aaaaaa', marginBottom: 6 }} htmlFor="verify-type">Credential Type</label>
                                    <select style={{ width: '100%', padding: '10px 14px', background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 6, color: '#ffffff', fontFamily: 'inherit', fontSize: '0.9375rem', outline: 'none', cursor: 'pointer', boxSizing: 'border-box' }} id="verify-type" value={type} onChange={e => setType(e.target.value)}>
                                        <option value="certificate">Certificate</option>
                                        <option value="diploma">Diploma</option>
                                        <option value="badge">Badge</option>
                                        <option value="license">License</option>
                                        <option value="award">Award</option>
                                    </select>
                                </div>
                                <div style={{ marginBottom: 16 }}>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 500, color: '#aaaaaa', marginBottom: 6 }} htmlFor="verify-data">Additional Data (JSON, optional)</label>
                                    <textarea style={{ width: '100%', padding: '10px 14px', background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 6, color: '#ffffff', fontFamily: 'inherit', fontSize: '0.9375rem', outline: 'none', resize: 'vertical', minHeight: 80, boxSizing: 'border-box' }} id="verify-data" value={dataField} onChange={e => setDataField(e.target.value)} placeholder='{"course": "Kubernetes 101", "grade": "A+"}' rows={3} />
                                </div>
                            </>
                        )}
                        <button type="submit" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, width: '100%', padding: '12px 24px', border: '1px solid #444444', borderRadius: 6, fontFamily: 'inherit', fontSize: '0.9375rem', fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer', marginTop: 8, background: '#ffffff', color: '#000000', opacity: loading ? 0.5 : 1 }} disabled={loading} id="verify-btn">
                            {loading ? 'Verifying...' : <><FiCheckCircle size={18} /> Verify Credential</>}
                        </button>
                    </form>
                </div>

                {/* Result Card */}
                <div style={{ background: '#111111', border: '1px solid #2a2a2a', borderRadius: 12, padding: 24 }}>
                    <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: '#666666', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 20 }}>Verification Result</h3>

                    {!result && !error && (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', textAlign: 'center', color: '#666666' }}>
                            <FiCheckCircle size={48} opacity={0.2} />
                            <p style={{ marginTop: 12, fontSize: '0.875rem' }}>Submit the form to verify a credential</p>
                        </div>
                    )}

                    {error && (
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '14px 16px', borderRadius: 6, fontSize: '0.875rem', marginBottom: 16, background: '#1a1a1a', border: '1px solid #444444', color: '#999999' }} id="verify-error">
                            <FiXCircle size={20} style={{ flexShrink: 0, marginTop: 1 }} />
                            <span>{error}</span>
                        </div>
                    )}

                    {result && (
                        <>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 20, borderRadius: 8, marginBottom: 16, background: '#111111', border: '1px solid #333333' }} id="verify-result">
                                <div style={{ width: 52, height: 52, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, background: '#1a1a1a', color: result.valid ? '#ffffff' : '#666666' }}>
                                    {result.valid ? <FiCheckCircle size={28} /> : <FiXCircle size={28} />}
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '0.05em', color: result.valid ? '#ffffff' : '#666666' }}>{result.valid ? 'VERIFIED' : 'NOT FOUND'}</h4>
                                    <p style={{ fontSize: '0.8125rem', color: '#aaaaaa', marginTop: 2 }}>{result.message}</p>
                                </div>
                            </div>

                            {result.valid && (
                                <div style={{ marginTop: 16, borderTop: '1px solid #2a2a2a', paddingTop: 16 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #2a2a2a' }}>
                                        <span style={{ fontSize: '0.8125rem', color: '#666666', fontWeight: 500 }}>Credential ID</span>
                                        <span style={{ fontSize: '0.75rem', color: '#cccccc', fontFamily: "'SF Mono', 'Fira Code', monospace", textAlign: 'right', maxWidth: '60%', wordBreak: 'break-all' }}>{result.credentialId}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #2a2a2a' }}>
                                        <span style={{ fontSize: '0.8125rem', color: '#666666', fontWeight: 500 }}>Originally Issued By</span>
                                        <span style={{ background: '#1a1a1a', color: '#cccccc', border: '1px solid #333333', padding: '3px 10px', borderRadius: 100, fontSize: '0.75rem', fontWeight: 600 }}>{result.issuedBy}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #2a2a2a' }}>
                                        <span style={{ fontSize: '0.8125rem', color: '#666666', fontWeight: 500 }}>Issued At</span>
                                        <span style={{ fontSize: '0.875rem', color: '#ffffff' }}>{result.timestamp && new Date(result.timestamp).toLocaleString()}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0' }}>
                                        <span style={{ fontSize: '0.8125rem', color: '#666666', fontWeight: 500 }}>Verified By</span>
                                        <span style={{ background: '#1a1a1a', color: '#cccccc', border: '1px solid #333333', padding: '3px 10px', borderRadius: 100, fontSize: '0.75rem', fontWeight: 600 }}>{result.verifiedBy}</span>
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

export default VerificationPage;
