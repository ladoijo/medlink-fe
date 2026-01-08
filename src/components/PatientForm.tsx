import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import InputField from '@/components/InputField';
import type { Patient, PatientFormData } from '../types';

const patientSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format'),
  gender: z.string().min(1, 'Gender is required'),
  phone: z
    .string()
    .min(1, 'Phone is required')
    .regex(/^\+?\d{1,15}$/, 'Invalid phone format'),
  address: z.string().min(1, 'Address is required'),
  suburb: z.string().min(1, 'Suburb is required'),
  state: z.string().min(1, 'State is required'),
  postcode: z.string().min(1, 'Postcode is required')
});

interface PatientFormProps {
  initialData?: Patient;
  onSubmit: (data: PatientFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

const PatientForm = ({ initialData, onSubmit, onCancel, isLoading }: PatientFormProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<PatientFormData>({
    resolver: zodResolver(patientSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      gender: '',
      phone: '',
      address: '',
      suburb: '',
      state: '',
      postcode: ''
    }
  });

  useEffect(() => {
    if (initialData) {
      reset({
        firstName: initialData.firstName,
        lastName: initialData.lastName,
        dateOfBirth: initialData.dateOfBirth,
        gender: initialData.gender,
        phone: initialData.phone,
        address: initialData.address,
        suburb: initialData.suburb,
        state: initialData.state,
        postcode: initialData.postcode
      });
    }
  }, [initialData, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          id="firstName"
          label="First Name"
          requiredMark
          variant="dark"
          error={errors.firstName?.message}
          {...register('firstName')}
        />
        <InputField
          id="lastName"
          label="Last Name"
          requiredMark
          variant="dark"
          error={errors.lastName?.message}
          {...register('lastName')}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          id="dateOfBirth"
          label="Date of Birth"
          requiredMark
          variant="dark"
          type="date"
          error={errors.dateOfBirth?.message}
          {...register('dateOfBirth')}
        />
        <div className="space-y-1">
          <label htmlFor="gender" className="text-sm font-medium text-gray-300">
            Gender <span className="text-red-400">*</span>
          </label>
          <select
            id="gender"
            {...register('gender')}
            className={`w-full bg-black/20 border rounded-sm px-4 py-2 text-white focus:outline-none focus:ring-2 appearance-none ${
              errors.gender
                ? 'border-red-500/50 focus:ring-red-500/50'
                : 'border-white/10 focus:ring-blue-500/50'
            }`}
          >
            <option value="">Select Gender</option>
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
          </select>
          {errors.gender && <span className="text-xs text-red-400">{errors.gender.message}</span>}
        </div>
      </div>

      <div className="space-y-1">
        <InputField
          id="phone"
          label="Phone"
          requiredMark
          variant="dark"
          error={errors.phone?.message}
          {...register('phone')}
        />
      </div>

      <div className="space-y-1">
        <label htmlFor="address" className="text-sm font-medium text-gray-300">
          Address <span className="text-red-400">*</span>
        </label>
        <textarea
          id="address"
          rows={2}
          {...register('address')}
          className={`w-full bg-black/20 border rounded-sm px-4 py-2 text-white focus:outline-none focus:ring-2 ${
            errors.address
              ? 'border-red-500/50 focus:ring-red-500/50'
              : 'border-white/10 focus:ring-blue-500/50'
          }`}
        />
        {errors.address && <span className="text-xs text-red-400">{errors.address.message}</span>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <InputField
          id="suburb"
          label="Suburb"
          requiredMark
          variant="dark"
          error={errors.suburb?.message}
          {...register('suburb')}
        />
        <InputField
          id="state"
          label="State"
          requiredMark
          variant="dark"
          error={errors.state?.message}
          {...register('state')}
        />
        <InputField
          id="postcode"
          label="Post Code"
          requiredMark
          variant="dark"
          error={errors.postcode?.message}
          {...register('postcode')}
        />
      </div>

      <div className="flex gap-3 pt-4 border-t border-white/10">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 px-4 py-2 rounded-sm border border-white/10 hover:bg-white/5 text-gray-300 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 px-4 py-2 rounded-sm bg-emerald-400 hover:bg-emerald-500 text-white font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {(() => {
            if (isLoading) return 'Saving...';
            return initialData ? 'Update Patient' : 'Submit';
          })()}
        </button>
      </div>
    </form>
  );
};

export default PatientForm;
