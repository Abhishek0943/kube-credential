export interface VerificationRequest {
    credentialId?: string;
    name?: string;
    email?: string;
    type?: string;
    data?: Record<string, unknown>;
}

export interface VerificationResponse {
    valid: boolean;
    message: string;
    credentialId?: string;
    issuedBy?: string;
    timestamp?: string;
    verifiedBy?: string;
}
