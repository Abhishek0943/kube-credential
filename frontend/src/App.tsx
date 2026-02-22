import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { HiShieldCheck } from 'react-icons/hi2';
import { FiFilePlus, FiCheckCircle } from 'react-icons/fi';
import IssuancePage from './pages/IssuancePage';
import VerificationPage from './pages/VerificationPage';

function App() {
    return (
        <BrowserRouter>
            <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#000000', fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif", color: '#ffffff', lineHeight: 1.6 }}>

                <header style={{ position: 'sticky', top: 0, zIndex: 100, background: '#0a0a0a', borderBottom: '1px solid #2a2a2a' }}>
                    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <div style={{ width: 36, height: 36, borderRadius: 8, background: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000000' }}>
                                <HiShieldCheck size={20} />
                            </div>
                            <h1 style={{ fontSize: '1.2rem', fontWeight: 700, letterSpacing: '-0.02em', color: '#ffffff' }}>Kube Credential</h1>
                        </div>
                        <nav style={{ display: 'flex', gap: 4 }}>
                            <NavLink to="/" end style={({ isActive }) => ({ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 6, textDecoration: 'none', fontSize: '0.875rem', fontWeight: 500, color: isActive ? '#ffffff' : '#666666', background: isActive ? '#1a1a1a' : 'transparent', border: isActive ? '1px solid #2a2a2a' : '1px solid transparent' })}>
                                <FiFilePlus size={16} /> Issue
                            </NavLink>
                            <NavLink to="/verify" style={({ isActive }) => ({ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 6, textDecoration: 'none', fontSize: '0.875rem', fontWeight: 500, color: isActive ? '#ffffff' : '#666666', background: isActive ? '#1a1a1a' : 'transparent', border: isActive ? '1px solid #2a2a2a' : '1px solid transparent' })}>
                                <FiCheckCircle size={16} /> Verify
                            </NavLink>
                        </nav>
                    </div>
                </header>

                <main style={{ flex: 1, maxWidth: 1200, margin: '0 auto', padding: '32px 24px', width: '100%' }}>
                    <Routes>
                        <Route path="/" element={<IssuancePage />} />
                        <Route path="/verify" element={<VerificationPage />} />
                    </Routes>
                </main>

                <footer style={{ textAlign: 'center', padding: '20px 24px', color: '#666666', fontSize: '0.8125rem', borderTop: '1px solid #2a2a2a' }}>
                    <p>Kube Credential &copy; {new Date().getFullYear()} — Microservice-based Credential System</p>
                </footer>
            </div>
        </BrowserRouter>
    );
}

export default App;
