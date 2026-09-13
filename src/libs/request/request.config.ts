import { isServer, isString } from '@/commons/utils/validators';
import { getHeadersForServer } from './server.request.config';
import type { RequestBody, RequestOptions } from './types';

export enum ApiServer {
  SELF = 'SELF',
  BASE_API = 'BASE_API',
}

export const BASE_API_URL = {
  [ApiServer.SELF]: {
    clientApi: String(process.env.NEXT_PUBLIC_HOST_URL),
    serverApi: String(process.env.HOST_URL),
  },
  [ApiServer.BASE_API]: {
    clientApi: String(process.env.NEXT_PUBLIC_BASE_CLIENT_API_URL),
    serverApi: String(process.env.BASE_SERVER_API_URL),
  },
};

export function getBaseUrl(apiServer: ApiServer): string {
  const conf = BASE_API_URL[apiServer];
  return isServer() ? conf.serverApi : conf.clientApi;
}

export async function getRequestOptions(
  customOptions?: RequestOptions,
  _apiServer?: ApiServer,
): Promise<RequestOptions> {
  const serverHeaders = isServer() ? await getHeadersForServer() : {};

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...serverHeaders,
  };

  const defaultOptions: RequestOptions = {
    headers,
    next: { revalidate: 0 },
    credentials: 'include',
  };

  // Merge options with customOptions taking precedence
  return {
    ...defaultOptions,
    ...customOptions,
    headers: {
      ...defaultOptions.headers,
      ...customOptions?.headers,
    },
    next: {
      ...defaultOptions.next,
      ...customOptions?.next,
    },
  };
}

export const parseRequestBody = (body: RequestBody) => {
  if (!body) return undefined;
  if (body instanceof FormData) return body;
  if (!isString(body)) {
    return JSON.stringify(body);
  }
  return body;
};
