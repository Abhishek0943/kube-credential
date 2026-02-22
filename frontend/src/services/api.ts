const ISSUANCE_URL = import.meta.env.VITE_ISSUANCE_URL || 'http://localhost:3001';
const VERIFICATION_URL = import.meta.env.VITE_VERIFICATION_URL || 'http://localhost:3002';

export interface IssuancePayload {
    name: string;
    email: string;
    type: string;
    data: Record<string, string>;
}

export interface IssuanceResult {
    success: boolean;
    message: string;
    credential?: {
        id: string;
        credentialHash: string;
        credential: {
            id: string;
            name: string;
            email: string;
            type: string;
            data: Record<string, unknown>;
        };
        issuedBy: string;
        issuedAt: string;
    };
    issuedBy?: string;
    timestamp?: string;
}

export interface VerificationPayload {
    credentialId?: string;
    name?: string;
    email?: string;
    type?: string;
    data?: Record<string, string>;
}

export interface VerificationResult {
    valid: boolean;
    message: string;
    credentialId?: string;
    issuedBy?: string;
    timestamp?: string;
    verifiedBy?: string;
}

export async function issueCredential(payload: IssuancePayload): Promise<IssuanceResult> {
    const res = await fetch(`${ISSUANCE_URL}/api/credentials/issue`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });
    return res.json();
}

export async function verifyCredential(payload: VerificationPayload): Promise<VerificationResult> {
    const res = await fetch(`${VERIFICATION_URL}/api/credentials/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });
    return res.json();
}
