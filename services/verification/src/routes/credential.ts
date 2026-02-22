import { Router, Request, Response } from 'express';
import crypto from 'crypto';
import { findById, findByHash } from '../db/database';
import { VerificationRequest, VerificationResponse } from '../types';

const router = Router();

function getWorkerId(): string {
    return process.env.WORKER_ID || process.env.HOSTNAME || `worker-${process.pid}`;
}

function hashCredential(credential: { name: string; email: string; type: string; data: Record<string, unknown> }): string {
    const payload = JSON.stringify({
        name: credential.name,
        email: credential.email,
        type: credential.type,
        data: credential.data,
    });
    return crypto.createHash('sha256').update(payload).digest('hex');
}

// POST /api/credentials/verify
router.post('/verify', async (req: Request, res: Response) => {
    try {
        const body: VerificationRequest = req.body;
        const workerId = getWorkerId();

        // Verify by credential ID
        if (body.credentialId) {
            const row = await findById(body.credentialId);
            if (row) {
                const response: VerificationResponse = {
                    valid: true,
                    message: `Credential verified by ${workerId}`,
                    credentialId: row.credentialId,
                    issuedBy: row.issuedBy,
                    timestamp: row.issuedAt,
                    verifiedBy: workerId,
                };
                return res.status(200).json(response);
            } else {
                const response: VerificationResponse = {
                    valid: false,
                    message: 'Credential not found. The provided credential ID does not match any issued credential.',
                    verifiedBy: workerId,
                };
                return res.status(200).json(response);
            }
        }

        // Verify by credential payload (hash match)
        if (body.name && body.email && body.type) {
            const hash = hashCredential({
                name: body.name,
                email: body.email,
                type: body.type,
                data: body.data || {},
            });

            const row = await findByHash(hash);
            if (row) {
                const response: VerificationResponse = {
                    valid: true,
                    message: `Credential verified by ${workerId}`,
                    credentialId: row.credentialId,
                    issuedBy: row.issuedBy,
                    timestamp: row.issuedAt,
                    verifiedBy: workerId,
                };
                return res.status(200).json(response);
            } else {
                const response: VerificationResponse = {
                    valid: false,
                    message: 'Credential not found. No matching credential has been issued.',
                    verifiedBy: workerId,
                };
                return res.status(200).json(response);
            }
        }

        // Neither ID nor sufficient payload provided
        const response: VerificationResponse = {
            valid: false,
            message: 'Invalid request. Provide a credentialId, or name, email, and type to verify.',
        };
        return res.status(400).json(response);
    } catch (error) {
        console.error('Verification error:', error);
        const response: VerificationResponse = {
            valid: false,
            message: 'Internal server error during credential verification.',
        };
        return res.status(500).json(response);
    }
});

// GET /api/credentials/health
router.get('/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'verification', worker: getWorkerId() });
});

export default router;
