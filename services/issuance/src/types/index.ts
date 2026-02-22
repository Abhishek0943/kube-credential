export interface Credential {
    id: string;
    name: string;
    email: string;
    type: string;
    data: Record<string, unknown>;
}

export interface IssuedCredential {
    id: string;
    credentialHash: string;
    credential: Credential;
    issuedBy: string;
    issuedAt: string;
}

export interface IssuanceResponse {
    success: boolean;
    message: string;
    credential?: IssuedCredential;
    issuedBy?: string;
    timestamp?: string;
}
