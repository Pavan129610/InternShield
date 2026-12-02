import { translateText, type Language } from '../i18n/I18nContext';

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB per SRS FR-SUB-01

export const OFFER_ALLOWED_EXTENSIONS = ['.pdf', '.jpg', '.jpeg', '.png', '.docx'] as const;
export const OFFER_ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/png',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

export const SCREENSHOT_ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp'] as const;
export const SCREENSHOT_ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
]);

const BLOCKED_EXECUTABLE_EXTENSIONS = [
  '.apk',
  '.exe',
  '.msi',
  '.bat',
  '.cmd',
  '.sh',
  '.js',
  '.vbs',
  '.jar',
  '.dmg',
  '.app',
  '.zip',
  '.rar',
];

export interface UploadedFileMetadata {
  name: string;
  sizeBytes: number;
  mimeType: string;
  extension: string;
}

export interface FileValidationResult {
  valid: boolean;
  error?: string;
  metadata?: UploadedFileMetadata;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getExtension(filename: string): string {
  const idx = filename.lastIndexOf('.');
  return idx >= 0 ? filename.slice(idx).toLowerCase() : '';
}

/**
 * Strictly static file metadata validation (NFR-SEC-05).
 * Never executes, parses macros, or unpacks uploaded files or APKs.
 */
export function validateUploadedFile(
  file: File,
  mode: 'offer_document' | 'chat_screenshot',
  language: Language = 'en'
): FileValidationResult {
  const ext = getExtension(file.name);

  if (BLOCKED_EXECUTABLE_EXTENSIONS.includes(ext)) {
    return {
      valid: false,
      error: translateText(
        language,
        'Files with "{ext}" extension are blocked for safety. InternShield never executes APKs, scripts, or archives.',
        { ext }
      ),
    };
  }

  const allowedExts: readonly string[] =
    mode === 'offer_document' ? OFFER_ALLOWED_EXTENSIONS : SCREENSHOT_ALLOWED_EXTENSIONS;
  const allowedMimes =
    mode === 'offer_document' ? OFFER_ALLOWED_MIME_TYPES : SCREENSHOT_ALLOWED_MIME_TYPES;

  const extAllowed = allowedExts.includes(ext);
  const mimeAllowed = !file.type || allowedMimes.has(file.type);

  if (!extAllowed || !mimeAllowed) {
    const label = translateText(
      language,
      mode === 'offer_document' ? 'PDF, JPG, PNG, or DOCX' : 'JPG, PNG, or WEBP image'
    );
    return {
      valid: false,
      error: translateText(
        language,
        'Unsupported file format ("{ext}"). Upload a {label} file.',
        { ext: ext || file.type || 'unknown', label }
      ),
    };
  }

  if (file.size === 0) {
    return {
      valid: false,
      error: translateText(
        language,
        'The selected file is empty (0 bytes). Choose a valid file.'
      ),
    };
  }

  if (file.size > MAX_UPLOAD_BYTES) {
    return {
      valid: false,
      error: translateText(language, 'File size ({size}) exceeds the 10 MB maximum limit.', {
        size: formatFileSize(file.size),
      }),
    };
  }

  return {
    valid: true,
    metadata: {
      name: file.name,
      sizeBytes: file.size,
      mimeType: file.type || 'application/octet-stream',
      extension: ext,
    },
  };
}

export function isValidHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isValidPackageName(raw: string): boolean {
  return /^[a-zA-Z][a-zA-Z0-9_]*(\.[a-zA-Z0-9_]+){1,}$/.test(raw.trim());
}
