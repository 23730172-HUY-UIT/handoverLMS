import React, { useState } from "react";
import { Modal, ModalBody, ModalHeader, Button, Label } from "flowbite-react";

interface CriteriaOption {
  value: string;
  label: string;
}

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (filters: Record<string, string>) => void;
  criteria1?: { name: string; options: CriteriaOption[] };
  criteria2?: { name: string; options: CriteriaOption[] };
  criteria3?: { name: string; options: CriteriaOption[] };
  criteria4?: { name: string; options: CriteriaOption[] };
  criteria5?: { name: string; options: CriteriaOption[] };
}

const FilterModal: React.FC<FilterModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  criteria1,
  criteria2,
  criteria3,
  criteria4,
  criteria5,
}) => {
  const criteriaList = [
    criteria1,
    criteria2,
    criteria3,
    criteria4,
    criteria5,
  ].filter(Boolean);
  const [selectedFilters, setSelectedFilters] = useState<
    Record<string, string>
  >({});

  const handleChange = (criteriaName: string, value: string) => {
    setSelectedFilters((prev) => ({
      ...prev,
      [criteriaName]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(selectedFilters);
    onClose();
  };

  const handleReset = () => {
    setSelectedFilters({});
  };

  const shouldUseTwoColumns = criteriaList.length >= 4;

  return (
    <Modal show={isOpen} onClose={onClose} size="2xl">
      <ModalHeader>Bộ lọc</ModalHeader>
      <ModalBody>
        <form onSubmit={handleSubmit}>
          <div
            className={`grid gap-4 ${
              shouldUseTwoColumns ? "grid-cols-2" : "grid-cols-1"
            }`}
          >
            {criteriaList.map((criteria, index) => (
              <div key={index} className="mb-4">
                <Label htmlFor={`criteria-${index}`} className="mb-2 block">
                  {criteria!.name}
                </Label>
                <select
                  id={`criteria-${index}`}
                  value={selectedFilters[criteria!.name] || ""}
                  onChange={(e) => handleChange(criteria!.name, e.target.value)}
                  className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500"
                >
                  <option value="">Chọn {criteria!.name}</option>
                  {criteria!.options.map((option, optIndex) => (
                    <option key={optIndex} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-end gap-2">
            <Button color="gray" onClick={handleReset} type="button">
              Đặt lại
            </Button>
            <Button type="submit">Áp dụng</Button>
          </div>
        </form>
      </ModalBody>
    </Modal>
  );
};

export default FilterModal;
