import mongoose, { Schema, Document } from 'mongoose';

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/kube_credential';

// Credential document interface
export interface ICredential extends Document {
    credentialId: string;
    credentialHash: string;
    name: string;
    email: string;
    type: string;
    data: Record<string, unknown>;
    issuedBy: string;
    issuedAt: string;
}

// Mongoose schema
const credentialSchema = new Schema<ICredential>({
    credentialId: { type: String, required: true, unique: true },
    credentialHash: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    type: { type: String, required: true },
    data: { type: Schema.Types.Mixed, default: {} },
    issuedBy: { type: String, required: true },
    issuedAt: { type: String, required: true },
}, {
    timestamps: true,
});

// Indexes for fast lookups
credentialSchema.index({ credentialHash: 1 });
credentialSchema.index({ credentialId: 1 });

const Credential = mongoose.model<ICredential>('Credential', credentialSchema);

// Connect to MongoDB
export async function connectDatabase(): Promise<void> {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('📦 Connected to MongoDB:', MONGO_URI);
    } catch (error) {
        console.error('❌ MongoDB connection error:', error);
        process.exit(1);
    }
}

// Find credential by hash
export async function findByHash(hash: string): Promise<ICredential | null> {
    return Credential.findOne({ credentialHash: hash });
}

// Find credential by ID
export async function findById(id: string): Promise<ICredential | null> {
    return Credential.findOne({ credentialId: id });
}

// Insert a new credential
export async function insertCredential(
    id: string,
    hash: string,
    name: string,
    email: string,
    type: string,
    data: Record<string, unknown>,
    issuedBy: string,
    issuedAt: string
): Promise<ICredential> {
    const credential = new Credential({
        credentialId: id,
        credentialHash: hash,
        name,
        email,
        type,
        data,
        issuedBy,
        issuedAt,
    });
    return credential.save();
}

export default Credential;
