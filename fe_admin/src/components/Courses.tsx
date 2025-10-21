import { Course } from "../../type.ts";
import {
  Button,
  Checkbox,
  Modal,
  ModalBody,
  ModalHeader,
  Label,
} from "flowbite-react";
import { useState } from "react";
type ListCourseProps = {
  courses: Course[];
  show;
  onClose;
  onConfirm;
  initialSelected: [];
};
export default function ListCourseModal({
  courses,
  show,
  onClose,
  onConfirm,
  initialSelected,
}: ListCourseProps) {
  const [selected, setSelected] = useState<string[]>(initialSelected);
  const toggleCourseList = (courseId: string, checked: boolean) => {
    setSelected((prev) =>
      checked ? [...prev, courseId] : prev.filter((id) => id !== courseId)
    );
  };
  return (
    <Modal size="md" show={show} onClose={onClose}>
      <ModalHeader> Choose Courses</ModalHeader>
      <ModalBody>
        <form action="" className="space-y-4">
          {courses.map((course) => (
            <div key={course.id} className="flex items-center gap-2">
              <Checkbox
                id={course.id}
                checked={selected.includes(course.id)}
                onChange={(e) => toggleCourseList(course.id, e.target.checked)}
              />
              <Label htmlFor={course.id}>{course.title}</Label>
            </div>
          ))}
          <Button
            type="button"
            onClick={() => {
              onConfirm(selected)
              console.log("khóa đã chọn ", selected);
              onClose();
            }}
          >
            Confirm
          </Button>
        </form>
      </ModalBody>
    </Modal>
  );
}
