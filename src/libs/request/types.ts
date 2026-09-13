export interface RequestOptions extends Omit<RequestInit, 'next'> {
  next?: {
    revalidate?: number | false;
    tags?: string[];
  };
  onProgress?: (progress: number) => void;
}

export type RequestBody =
  | string[]
  | number[]
  | FormData
  | BodyInit
  | null
  | undefined;

export interface FileServerUploadResponse {
  tempUrl: string;
  fingerPrint: string;
  fileName: string;
  success: boolean;
  size: number;
  bucketName: string;
  pathHash: string;
}

export interface ApiError {
  errorMessage?: string;
  message?: string;
  [key: string]: unknown;
}
