export interface Pageable<T> {
  content?: T[];
  number: number;
  size: number;
  totalPages: number;
  numberOfElements: number;
  totalElements: number;
  previousPage: boolean;
  sort: string;
}

export interface ApiResponse<T> {
  success: boolean;
  errorMessage: string | null;
  errorCode: string | null;
  meta: unknown | null;
  data: T;
}

export interface Query {
  pageNumber?: number;
  pageSize?: number;
  sort?: string;
  filter?: Record<string, (string | number)[]>;
  [key: string]:
    | string
    | number
    | (string | number)[]
    | Record<string, (string | number)[]>
    | undefined;
}

export interface PageInfo {
  pathname: string;
  fullUrl: string;
  query: Query;
  host: string;
  platform: string;
  isApp: boolean;
  isMSite: boolean;
  referer: string;
  userAgent: string;
  pageName: string;
  prevPageName: string;
}

export interface PageMetaProps {
  canonicalUrl?: string;
  title?: string;
  metaType?: string;
  description?: string;
  metaKeywords?: string;
  image?: string;
  metaArticle?: string;
}

export interface Option {
  label: string;
  value: string;
}

export type StringMap = Record<string, string>;
