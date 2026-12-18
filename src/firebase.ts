import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocFromServer,
  getDocs,
  getFirestore,
  initializeFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const db = (() => {
  try {
    return initializeFirestore(
      app,
      { experimentalForceLongPolling: true },
      firebaseConfig.firestoreDatabaseId,
    );
  } catch {
    return getFirestore(app, firebaseConfig.firestoreDatabaseId);
  }
})();
export const auth = getAuth(app);

export const ADMIN_EMAILS = ['smmansuri232@gmail.com', 'subhanmansuri1110@gmail.com'] as const;

export const PROJECT_TYPES = [
  'Business website',
  'Clean, modern UI',
  'Web app',
  'Other',
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

export const INQUIRY_STATUSES = ['new', 'contacted', 'archived'] as const;
export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

/**
 * Synchronized verbatim with firebase-blueprint.json and firestore.rules
 */
export const INQUIRY_LIMITS = {
  name: { min: 2, max: 100 },
  contact: { min: 5, max: 120 },
  message: { min: 5, max: 1000 },
} as const;

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

export interface InquiryRecord {
  id: string;
  name: string;
  contact: string;
  projectType: ProjectType;
  message: string;
  status: InquiryStatus;
  createdAt: Date | null;
}

export interface CreateInquiryInput {
  name: string;
  contact: string;
  projectType: ProjectType;
  message: string;
}

export function isAdminUser(user: User | null): boolean {
  if (!user || !user.emailVerified || !user.email) {
    return false;
  }
  return (ADMIN_EMAILS as readonly string[]).includes(user.email.toLowerCase());
}

export async function submitCustomerInquiry(input: CreateInquiryInput): Promise<string> {
  const name = input.name.trim().slice(0, INQUIRY_LIMITS.name.max);
  const contact = input.contact.trim().slice(0, INQUIRY_LIMITS.contact.max);
  const message = input.message.trim().slice(0, INQUIRY_LIMITS.message.max);
  const projectType: ProjectType = PROJECT_TYPES.includes(input.projectType)
    ? input.projectType
    : 'Business website';

  if (name.length < INQUIRY_LIMITS.name.min) {
    throw new Error(`Please enter your name (at least ${INQUIRY_LIMITS.name.min} characters).`);
  }
  if (contact.length < INQUIRY_LIMITS.contact.min) {
    throw new Error(
      `Please enter a valid phone number or email (at least ${INQUIRY_LIMITS.contact.min} characters).`,
    );
  }
  if (message.length < INQUIRY_LIMITS.message.min) {
    throw new Error(
      `Please share a few details about your project (at least ${INQUIRY_LIMITS.message.min} characters).`,
    );
  }

  const inquiryRef = doc(collection(db, 'inquiries'));
  const path = `inquiries/${inquiryRef.id}`;

  try {
    await setDoc(inquiryRef, {
      name,
      contact,
      projectType,
      message,
      status: 'new' satisfies InquiryStatus,
      createdAt: serverTimestamp(),
    });
    return inquiryRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchCustomerInquiries(): Promise<InquiryRecord[]> {
  const path = 'inquiries';
  try {
    const q = query(
      collection(db, path),
      where('createdAt', '>=', Timestamp.fromMillis(0)),
      orderBy('createdAt', 'desc'),
      limit(50),
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((item) => {
      const data = item.data();
      const rawTs = data.createdAt;
      const createdAt = rawTs instanceof Timestamp ? rawTs.toDate() : null;
      return {
        id: item.id,
        name: String(data.name ?? ''),
        contact: String(data.contact ?? ''),
        projectType: PROJECT_TYPES.includes(data.projectType)
          ? (data.projectType as ProjectType)
          : 'Other',
        message: String(data.message ?? ''),
        status: INQUIRY_STATUSES.includes(data.status)
          ? (data.status as InquiryStatus)
          : 'new',
        createdAt,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateInquiryStatus(id: string, status: InquiryStatus): Promise<void> {
  const path = `inquiries/${id}`;
  try {
    await updateDoc(doc(db, 'inquiries', id), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteInquiry(id: string): Promise<void> {
  const path = `inquiries/${id}`;
  try {
    await deleteDoc(doc(db, 'inquiries', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function signInAdminWithGoogle(): Promise<User> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const result = await signInWithPopup(auth, provider);
  return result.user;
}

export async function signOutAdmin(): Promise<void> {
  await signOut(auth);
}

export { onAuthStateChanged, type User };
