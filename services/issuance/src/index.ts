import express from 'express';
import cors from 'cors';
import credentialRoutes from './routes/credential';
import { connectDatabase } from './db/database';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/credentials', credentialRoutes);

// Root endpoint
app.get('/', (_req, res) => {
    res.json({
        service: 'Kube Credential — Issuance Service',
        version: '1.0.0',
        endpoints: {
            issue: 'POST /api/credentials/issue',
            health: 'GET /api/credentials/health',
        },
    });
});

// Connect to MongoDB and start server
async function start() {
    await connectDatabase();
    app.listen(PORT, () => {
        console.log(`🚀 Issuance Service running on port ${PORT}`);
        console.log(`   Worker ID: ${process.env.WORKER_ID || process.env.HOSTNAME || `worker-${process.pid}`}`);
    });
}

start().catch((err) => {
    console.error('Failed to start Issuance Service:', err);
    process.exit(1);
});

export default app;
