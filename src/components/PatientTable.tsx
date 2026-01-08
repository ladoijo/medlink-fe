import { ChevronLeft, ChevronRight, Edit2, Trash2 } from 'lucide-react';
import type { PageMeta, Patient } from '../types';

interface PatientTableProps {
  patients: Patient[];
  meta: PageMeta;
  loading: boolean;
  onPageChange: (page: number) => void;
  onEdit: (patient: Patient) => void;
  onDelete: (patient: Patient) => void;
}

const PatientTable = ({
  patients,
  meta,
  loading,
  onPageChange,
  onEdit,
  onDelete
}: PatientTableProps) => {
  if (loading) {
    return (
      <div className="w-full h-64 flex items-center justify-center bg-white/5 rounded-sm border border-white/10 animate-pulse">
        <span className="text-gray-400">Loading patients...</span>
      </div>
    );
  }

  return (
    <div className="bg-white/5 backdrop-blur-md border border-gray-200 rounded-sm overflow-hidden shadow-xl">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-emerald-400">
              <th className="px-6 py-4 text-sm font-semibold text-white">PID</th>
              <th className="px-6 py-4 text-sm font-semibold text-white">Name</th>
              <th className="px-6 py-4 text-sm font-semibold text-white">Gender</th>
              <th className="px-6 py-4 text-sm font-semibold text-white">Date of Birth</th>
              <th className="px-6 py-4 text-sm font-semibold text-white">Phone</th>
              <th className="px-6 py-4 text-sm font-semibold text-white text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {patients.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                  No patients found.
                </td>
              </tr>
            ) : (
              patients.map((patient) => (
                <tr key={patient.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-900 font-mono">{patient.pid}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {patient.firstName} {patient.lastName}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
                        ${patient.gender === 'MALE' ? 'bg-blue-500/10 text-blue-400' : 'bg-pink-500/10 text-pink-400'}`}
                    >
                      {patient.gender}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{patient.dateOfBirth}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{patient.phone}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit(patient)}
                        className="p-2 hover:bg-blue-500/10 text-gray-400 hover:text-blue-400 rounded-sm transition-colors"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(patient)}
                        className="p-2 hover:bg-red-500/10 text-gray-400 hover:text-red-400 rounded-sm transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between">
        <span className="text-sm text-gray-400">
          Showing <span className="text-gray-900 font-medium">{patients.length}</span> of{' '}
          <span className="text-gray-900 font-medium">{meta.totalElements}</span> results
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onPageChange(meta.page - 1)}
            disabled={meta.first}
            className="p-2 rounded-sm bg-black/20 border border-white/10 text-gray-400 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center px-4 rounded-sm bg-black/20 border border-white/10 text-sm text-gray-900">
            Page {meta.page} of {meta.totalPages || 1}
          </div>
          <button
            type="button"
            onClick={() => onPageChange(meta.page)}
            disabled={meta.last}
            className="p-2 rounded-sm bg-black/20 border border-white/10 text-gray-400 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PatientTable;
