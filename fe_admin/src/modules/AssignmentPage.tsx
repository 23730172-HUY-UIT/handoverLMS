import {
  Button,
  Checkbox,
  Label,
  Modal,
  ModalBody,
  ModalHeader,
  ModalFooter,
  Textarea,
  TextInput,
  Datepicker,
  Dropdown,
  DropdownItem,
} from "flowbite-react";
import { useEffect, useRef, useState } from "react";
import { set, useForm } from "react-hook-form";
import { fetchAllCourses, fetchCourseDetail } from "@/adminApi/courseApi";
import ListCourseModal from "../components/Courses";
import AssignEmployeeModal from "../modules/AssignEmployeeModal";
import { useUserManager } from "../../hooks/useUserManager";

export default function AssignmentPage({ onsubmit }) {
  const [openCourseModal, setOpenCourseModal] = useState(false);
  const [openEmployeeModal, setOpenEmployeeModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<string[]>([]);
  const [employee, setEmployee] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const courseNameInputRef = useRef<HTMLInputElement>(null);
  const [room, setRoom] = useState("");
  const [schedule, setSchedule] = useState();
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState<[]>([]);
  const [loading, setLoading] = useState(false);

  const getEmployeeData = useUserManager().users;

  const mappedcourse = (dt: any) =>
    dt.map((i: any) => ({ ...i, id: i.course_id }));

  useEffect(() => {
    setEmployee(getEmployeeData);
  }, [getEmployeeData]);

  useEffect(() => {
    setLoading(true);
    fetchAllCourses().then((data) => {
      setCourses(mappedcourse(data));
      console.log(courses);
      setLoading(false);
    });
  }, [openModal]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm();

  const onFormSubmit = (data) => {
    const fullData = { ...data, room };
    console.log("Form submitted", fullData);
    onsubmit?.(fullData);
    setOpenModal(false);
  };

  return (
    <>
      <Button onClick={() => setOpenModal(true)}>Create New Class</Button>
      <Modal
        show={openModal}
        size="5xl"
        popup
        onClose={() => setOpenModal(false)}
        initialFocus={courseNameInputRef}
      >
        <ModalHeader />
        <ModalBody className="!h-[70vh]">
          <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
            <h3 className="text-xl font-medium text-gray-900 dark:text-white">
              Create your class
            </h3>
            {/* Create class Name */}
            <div>
              <div className="mb-2 block">
                <Label htmlFor="className">Your Class Name</Label>
              </div>
              <TextInput
                id="className"
                placeholder="Enter class name"
                {...register("className", { required: true })}
                ref={(e) => {
                  register("className", { required: true }).ref(e);
                  courseNameInputRef.current = e;
                }}
              />
              {errors.className && (
                <p className="text-red-500 text-sm">Class name is required</p>
              )}
            </div>
            {/* Add desc for class */}
            <div>
              <div className="mb-2 block">
                <Label htmlFor="description">Description</Label>
              </div>
              <Textarea
                id="description"
                {...register("description", { required: true })}
              />
              {errors.description && (
                <p className="text-red-500 text-sm">Description is required</p>
              )}
            </div>
            {/* Set schedule & date */}
            <div className="flex flex-3 justify-between">
              <div className="w-xl mr-3">
                <div className="mb-2">
                  <Label htmlFor="schedule">Pick Schedule</Label>
                </div>
                <Datepicker
                  className="w-[80%]"
                  autoHide={true}
                  id="schedule"
                  name="schedule"
                  required
                  value={schedule}
                  onBlur={(e) =>
                    setValue("schedule", e.target.value, {
                      shouldValidate: true,
                    })
                  }
                />
              </div>
              <div className="w-xl">
                <div className="mb-2 ">
                  <Label htmlFor="booking-rooms">Booking Room</Label>
                </div>
                <Dropdown label={room || "Choose your Rooms"}>
                  {["Ha Noi", "DiaMonds", "Sunshine", "HR Training Room"].map(
                    (r) => (
                      <DropdownItem key={r} onClick={() => setRoom(r)}>
                        {r}
                      </DropdownItem>
                    )
                  )}
                </Dropdown>
              </div>
              <div className="w-xl">
                <div className="mb-2 w-2xs">
                  <Label htmlFor="description">Chọn Khóa học</Label>
                </div>
                <Button
                  type="button"
                  className="w-[60%]"
                  onClick={() => {
                    setOpenCourseModal(true);
                    console.log(courses);
                  }}
                >
                  {selectedCourse.length > 0
                    ? `${selectedCourse.length} khóa học`
                    : "Choose Courses"}
                </Button>
                {errors.courseAssign && (
                  <p className="text-red-500 text-sm">
                    Selected Course is required
                  </p>
                )}
                <ListCourseModal
                  courses={courses}
                  show={openCourseModal}
                  onClose={() => setOpenCourseModal(false)}
                  onConfirm={(courses) => {
                    setSelectedCourse(courses);
                    setValue("courseAssign", courses, { shouldValidate: true });
                  }}
                  initialSelected={selectedCourse || []}
                />
              </div>
            </div>
            {/* filter employee */}
            <div>
              {" "}
              <div className="mb-2 w-xs">
                <Label htmlFor="employeeAssign">Choose employee List</Label>
              </div>
              <Button
                type="button"
                className="w-[26%]"
                onClick={() => {
                  setOpenEmployeeModal(true);
                  console.log(employee);
                }}
              >
                {selectedEmployee.length > 0
                  ? `${selectedEmployee.length} nhân viên`
                  : "Choose Employees"}
              </Button>
              {errors.employeeAssign && (
                <p className="text-red-500 text-sm">
                  Selected Employee is required
                </p>
              )}
              <Modal
                show={openEmployeeModal}
                size="xxl"
                popup
                onClose={() => setOpenEmployeeModal(false)}
              >
                <ModalHeader className="font-bold p-4 text-lg">
                  Assign Employees
                </ModalHeader>
                <AssignEmployeeModal
                  employees={employee}
                  onSubmit={(selectedIds) => {
                    setSelectedEmployee(selectedIds);
                    setValue("employeeAssign", selectedIds, {
                      shouldValidate: true,
                    });
                    setOpenEmployeeModal(false);
                  }}
                />
              </Modal>
            </div>
            <div className="flex justify-between">
              <div className="flex items-center gap-2">
                <Checkbox id="online" />
                <Label htmlFor="online">Online</Label>
              </div>
            </div>
            <div className="w-full">
              <Button type="submit">Set Training Schedule</Button>
            </div>
          </form>
        </ModalBody>
      </Modal>
    </>
  );
}
