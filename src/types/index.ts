export interface Patient {
  id: number;
  pid: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  phone: string;
  address: string;
  suburb: string;
  state: string;
  postcode: string;
}

export interface PatientFormData {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  phone: string;
  address: string;
  suburb: string;
  state: string;
  postcode: string;
}

export interface PageMeta {
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface PaginatedData<T> {
  items: T[];
  meta: PageMeta;
}

export interface ApiResponse<T> {
  code: number;
  status: string;
  message: string;
  timestamp: string;
  data: T;
}

export interface PatientSearchParams {
  pid?: string;
  firstName?: string;
  lastName?: string;
  page?: number;
  size?: number;
}
