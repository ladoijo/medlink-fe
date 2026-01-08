import apiClient from './client';
import type {
    ApiResponse,
    PaginatedData,
    Patient,
    PatientFormData,
    PatientSearchParams
} from '../types';

export const getPatients = async (params: PatientSearchParams) => {
    const response = await apiClient.get<ApiResponse<PaginatedData<Patient>>>('/v1/persons', { params });
    return response.data;
};

export const getPatientById = async (id: string | number) => {
    const response = await apiClient.get<ApiResponse<Patient>>(`/v1/persons/${id}`);
    return response.data;
};

export const createPatient = async (data: PatientFormData) => {
    const response = await apiClient.post<ApiResponse<Patient>>('/v1/persons', data);
    return response.data;
};

export const updatePatient = async (id: string | number, data: PatientFormData) => {
    const response = await apiClient.put<ApiResponse<Patient>>(`/v1/persons/${id}`, data);
    return response.data;
};

export const deletePatient = async (id: string | number) => {
    const response = await apiClient.delete<ApiResponse<null>>(`/v1/persons/${id}`);
    return response.data;
};
