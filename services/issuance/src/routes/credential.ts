import { Router, Request, Response } from 'express';
import crypto from 'crypto';
import { v4 as uuidv4 } from 'uuid';
import { findByHash, insertCredential } from '../db/database';
import { Credential, IssuanceResponse } from '../types';

const router = Router();

function getWorkerId(): string {
    return process.env.WORKER_ID || process.env.HOSTNAME || `worker-${process.pid}`;
}

function hashCredential(credential: Omit<Credential, 'id'>): string {
    const payload = JSON.stringify({
        name: credential.name,
        email: credential.email,
        type: credential.type,
        data: credential.data,
    });
    return crypto.createHash('sha256').update(payload).digest('hex');
}

router.post('/issue', async (req: Request, res: Response) => {
    try {
        const { name, email, type, data } = req.body;

        // Validate input
        if (!name || !email || !type) {
            const response: IssuanceResponse = {
                success: false,
                message: 'Missing required fields: name, email, and type are required.',
            };
            return res.status(400).json(response);
        }

        const credentialInput: Omit<Credential, 'id'> = {
            name,
            email,
            type,
            data: data || {},
        };

        const hash = hashCredential(credentialInput);
        const workerId = getWorkerId();

        // Check if already issued
        const existing = await findByHash(hash);
        if (existing) {
            const response: IssuanceResponse = {
                success: true,
                message: `Credential already issued by ${existing.issuedBy}`,
                credential: {
                    id: existing.credentialId,
                    credentialHash: existing.credentialHash,
                    credential: {
                        id: existing.credentialId,
                        name: existing.name,
                        email: existing.email,
                        type: existing.type,
                        data: existing.data,
                    },
                    issuedBy: existing.issuedBy,
                    issuedAt: existing.issuedAt,
                },
                issuedBy: existing.issuedBy,
                timestamp: existing.issuedAt,
            };
            return res.status(200).json(response);
        }

        // Issue new credential
        const id = uuidv4();
        const issuedAt = new Date().toISOString();

        await insertCredential(id, hash, name, email, type, data || {}, workerId, issuedAt);

        const credential: Credential = { id, name, email, type, data: data || {} };
        const response: IssuanceResponse = {
            success: true,
            message: `Credential issued by ${workerId}`,
            credential: {
                id,
                credentialHash: hash,
                credential,
                issuedBy: workerId,
                issuedAt,
            },
            issuedBy: workerId,
            timestamp: issuedAt,
        };

        return res.status(201).json(response);
    } catch (error) {
        console.error('Issuance error:', error);
        const response: IssuanceResponse = {
            success: false,
            message: 'Internal server error during credential issuance.',
        };
        return res.status(500).json(response);
    }
});

router.get('/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'issuance', worker: getWorkerId() });
});

export default router;
