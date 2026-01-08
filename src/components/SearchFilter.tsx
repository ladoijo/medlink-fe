import { BrushCleaning, Search } from 'lucide-react';
import { useState } from 'react';
import type { PatientSearchParams } from '../types';
import InputField from './InputField';

interface SearchFilterProps {
  onSearch: (params: PatientSearchParams) => void;
}

const SearchFilter = ({ onSearch }: SearchFilterProps) => {
  const [pid, setPid] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  const handleSearch = () => {
    onSearch({
      pid: pid ?? undefined,
      firstName: firstName ?? undefined,
      lastName: lastName ?? undefined,
      page: 1 // Reset to first page on search
    });
  };

  const handleClear = () => {
    setPid('');
    setFirstName('');
    setLastName('');
    onSearch({
      pid: undefined,
      firstName: undefined,
      lastName: undefined,
      page: 1
    });
  };

  return (
    <div className="bg-white/5 border border-gray-200 p-6 rounded-sm shadow-xl">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_0.5fr] gap-4 items-end">
        <InputField
          id="pid"
          type="text"
          label="Patient ID"
          placeholder="e.g. P000000001"
          value={pid}
          onChange={(e) => setPid(e.target.value)}
        />
        <InputField
          id="firstName"
          type="text"
          label="First Name"
          placeholder="e.g. Rizal"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />
        <InputField
          id="lastName"
          type="text"
          label="Last Name"
          placeholder="e.g. Rashid"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />

        <div className="flex flex-row gap-2 items-center">
          <button
            type="button"
            onClick={handleSearch}
            className="flex flex-1/2 py-2.5 text-gray-500 items-center justify-center gap-2"
          >
            <Search className="w-6 h-6 hover:scale-125 transition-transform" />
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="flex flex-1/2 py-2.5 text-gray-500 items-center justify-center gap-2"
          >
            <BrushCleaning className="w-6 h-6 hover:scale-125 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchFilter;
