import React, { useState, useMemo } from "react";
import {
  Modal,
  Button,
  Label,
  TextInput,
  Select,
  Table,
  TableHead,
  TableHeadCell,
  TableBody,
  TableCell,
  TableRow,
  ModalBody,
  ModalHeader,
  Checkbox,
} from "flowbite-react";
import { HiFilter, HiSearch } from "react-icons/hi";

interface Employee {
  id: string;
  name: string;
  position: string;
  title: string;
  department: string;
  promotion: boolean;
}

interface FilterValues {
  name?: string;
  position?: string;
  title?: string;
  department?: string;
  promotion?: boolean;
}

interface AssignEmployeeModalProps {
  employees: Employee[];
  onSubmit: (selectedIds: string[]) => void;
  // onClose?: () => void;
}

const AssignEmployeeModal: React.FC<AssignEmployeeModalProps> = ({
  employees,
  onSubmit,
  // onClose,
}) => {
  const [filterVisible, setFilterVisible] = useState(false);
  const [filters, setFilters] = useState<FilterValues>({});
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const uniqueOptions = useMemo(() => {
    return {
      positions: [...new Set(employees.map((emp) => emp.position))].sort(),
      titles: [...new Set(employees.map((emp) => emp.title))].sort(),
      departments: [...new Set(employees.map((emp) => emp.department))].sort(),
    };
  }, [employees]);

  const handleFilter = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const values: FilterValues = {
      name: (formData.get("name") as string) || undefined,
      position: (formData.get("position") as string) || undefined,
      title: (formData.get("title") as string) || undefined,
      department: (formData.get("department") as string) || undefined,
      promotion:
        formData.get("promotion") === "true"
          ? true
          : formData.get("promotion") === "false"
          ? false
          : undefined,
    };
    setFilters(values);
    console.log(filters);
    setFilterVisible(false);
  };

  const handleResetFilter = () => {
    setFilters({});
  };

  const filteredEmployees = employees.filter((emp) => {
    return (
      (!filters.name ||
        emp.name.toLowerCase().includes(filters.name.toLowerCase())) &&
      (!filters.position || emp.position === filters.position) &&
      (!filters.title || emp.title === filters.title) &&
      (!filters.department || emp.department === filters.department) &&
      (filters.promotion === undefined || emp.promotion === filters.promotion)
    );
  });

  const handleSelectEmployee = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedIds.length === filteredEmployees.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredEmployees.map((emp) => emp.id));
    }
  };

  const handleSubmit = () => {
    onSubmit(selectedIds);
    // onClose?.();
    setSelectedIds([]);
  };

  return (
    <div className="p-6">
      <div className="mb-4 flex justify-between items-center">
        <Button onClick={() => setFilterVisible(true)}>
          <HiFilter className="mr-2 h-5 w-5" />
          Filter
        </Button>
        <Button onClick={handleSubmit} disabled={selectedIds.length === 0}>
          Submit ({selectedIds.length} selected)
        </Button>
      </div>

      <Table>
        <TableHead>
          <TableHeadCell>
            <Checkbox
              checked={
                selectedIds.length === filteredEmployees.length &&
                filteredEmployees.length > 0
              }
              onChange={handleSelectAll}
            />
          </TableHeadCell>
          <TableHeadCell>ID</TableHeadCell>
          <TableHeadCell>Name</TableHeadCell>
          <TableHeadCell>Position</TableHeadCell>
          <TableHeadCell>Title</TableHeadCell>
          <TableHeadCell>Department</TableHeadCell>
          <TableHeadCell>Promotion</TableHeadCell>
        </TableHead>
        <TableBody className="divide-y">
          {filteredEmployees.map((emp) => (
            <TableRow
              key={emp.id}
              className="bg-white dark:border-gray-700 dark:bg-gray-800"
            >
              <TableCell>
                <Checkbox
                  checked={selectedIds.includes(emp.id)}
                  onChange={() => handleSelectEmployee(emp.id)}
                />
              </TableCell>
              <TableCell>{emp.id}</TableCell>
              <TableCell>{emp.name}</TableCell>
              <TableCell>{emp.position}</TableCell>
              <TableCell>{emp.title}</TableCell>
              <TableCell>{emp.department}</TableCell>
              <TableCell>{emp.promotion ? "Yes" : "No"}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Modal
        show={filterVisible}
        onClose={() => setFilterVisible(false)}
        size="lg"
        position="top-right"
      >
        <ModalHeader>Filter Employees</ModalHeader>
        <ModalBody>
          <form onSubmit={handleFilter} className="space-y-6">
            <div>
              <Label htmlFor="name">Name</Label>
              <TextInput
                id="name"
                name="name"
                placeholder="Search by name"
                icon={HiSearch}
                defaultValue={filters.name}
              />
            </div>

            <div>
              <Label htmlFor="position">Position</Label>
              <Select
                id="position"
                name="position"
                defaultValue={filters.position}
              >
                <option value="">Select position</option>
                {uniqueOptions.positions.map((pos) => (
                  <option key={pos} value={pos}>
                    {pos}
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <Label htmlFor="title">Title</Label>
              <Select id="title" name="title" defaultValue={filters.title}>
                <option value="">Select title</option>
                {uniqueOptions.titles.map((title) => (
                  <option key={title} value={title}>
                    {title}
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <Label htmlFor="department">Department</Label>
              <Select
                id="department"
                name="department"
                defaultValue={filters.department}
              >
                <option value="">Select department</option>
                {uniqueOptions.departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <Label htmlFor="promotion">Promotion</Label>
              <Select
                id="promotion"
                name="promotion"
                defaultValue={filters.promotion === true ? "true" : ""}
              >
                <option value="">Select promotion</option>
                <option value="true">Yes</option>
                <option value="false">No</option>
              </Select>
            </div>

            <div className="flex gap-2">
              <Button type="submit">Apply Filter</Button>
              <Button color="gray" onClick={handleResetFilter}>
                Reset
              </Button>
            </div>
          </form>
        </ModalBody>
      </Modal>
    </div>
  );
};

export default AssignEmployeeModal;
