import { UserPlus } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { createPatient, deletePatient, getPatients, updatePatient } from '@/api/patientService';
import Modal from '@/components/Modal';
import PatientForm from '@/components/PatientForm';
import PatientTable from '@/components/PatientTable';
import SearchFilter from '@/components/SearchFilter';
import type { PageMeta, Patient, PatientFormData, PatientSearchParams } from '@/types';

const HomePage = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [meta, setMeta] = useState<PageMeta>({
    page: 0,
    size: 10,
    totalElements: 0,
    totalPages: 0,
    first: true,
    last: true,
    hasNext: false,
    hasPrevious: false
  });
  const [loading, setLoading] = useState(false);
  const [params, setParams] = useState<PatientSearchParams>({ page: 0, size: 10 });

  // Modal State
  const [modal, setModal] = useState<{
    isOpen: boolean;
    type: 'create' | 'edit' | 'delete' | null;
    data?: Patient;
  }>({ isOpen: false, type: null });

  const fetchPatients = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getPatients(params);
      setPatients(response.data.items);
      setMeta(response.data.meta);
    } catch (error) {
      console.error('Failed to fetch patients:', error);
      // In a real app, show toast notification here
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  const handleSearch = (newParams: PatientSearchParams) => {
    setParams((prev) => ({ ...prev, ...newParams }));
  };

  const handlePageChange = (page: number) => {
    setParams((prev) => ({ ...prev, page }));
  };

  const handleCreate = async (data: PatientFormData) => {
    setLoading(true);
    try {
      await createPatient(data);
      setModal({ isOpen: false, type: null });
      fetchPatients();
      toast.success('Patient has been created');
    } catch (error) {
      toast.error('Failed to create patient');
      console.error('Failed to create patient:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (data: PatientFormData) => {
    if (!modal.data) return;
    setLoading(true);
    try {
      await updatePatient(modal.data.id, data);
      setModal({ isOpen: false, type: null });
      fetchPatients();
      toast.success('Patient has been updated');
    } catch (error) {
      toast.error('Failed to update patient');
      console.error('Failed to update patient:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!modal.data) return;
    setLoading(true);
    try {
      await deletePatient(modal.data.id);
      setModal({ isOpen: false, type: null });
      fetchPatients();
      toast.success('Patient has been deleted');
    } catch (error) {
      toast.error('Failed to delete patient');
      console.error('Failed to delete patient:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold text-gray-900">Patient Management</h1>
          <p className="text-gray-400">Manage patient records and information.</p>
        </div>
        <button
          type="button"
          onClick={() => setModal({ isOpen: true, type: 'create' })}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-400 hover:bg-emerald-500 text-white rounded-sm font-medium shadow-lg shadow-blue-500/20 transition-all hover:scale-105"
        >
          <UserPlus className="w-5 h-5" />
          Add New Patient
        </button>
      </div>

      <SearchFilter onSearch={handleSearch} />

      <PatientTable
        patients={patients}
        meta={meta}
        loading={loading}
        onPageChange={handlePageChange}
        onEdit={(patient) => setModal({ isOpen: true, type: 'edit', data: patient })}
        onDelete={(patient) => setModal({ isOpen: true, type: 'delete', data: patient })}
      />

      {/* Create/Edit Modal */}
      <Modal
        isOpen={modal.isOpen && (modal.type === 'create' || modal.type === 'edit')}
        onClose={() => setModal({ isOpen: false, type: null })}
        title={modal.type === 'create' ? 'Add New Patient' : 'Edit Patient'}
      >
        <PatientForm
          initialData={modal.type === 'edit' ? modal.data : undefined}
          onSubmit={modal.type === 'create' ? handleCreate : handleUpdate}
          onCancel={() => setModal({ isOpen: false, type: null })}
          isLoading={loading}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={modal.isOpen && modal.type === 'delete'}
        onClose={() => setModal({ isOpen: false, type: null })}
        title="Confirm deletion"
      >
        <div className="space-y-4">
          <p className="text-white">
            Are you sure you want to delete{' '}
            <span className="font-bold text-gray-900">
              {modal.data?.firstName} {modal.data?.lastName}?
            </span>{' '}
            This action cannot be undone.
          </p>
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={() => setModal({ isOpen: false, type: null })}
              className="flex-1 px-4 py-2 rounded-sm border border-white/10 hover:bg-white/5 text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleDelete}
              disabled={loading}
              className="flex-1 px-4 py-2 rounded-sm bg-red-600 hover:bg-red-500 text-white font-medium transition-colors disabled:opacity-50"
            >
              {loading ? 'Deleting...' : 'Delete Patient'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default HomePage;
