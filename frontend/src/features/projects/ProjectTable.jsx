import useOwnerProjects from "./useOwnerProjects";
import Loading from "../../ui/Loading";
import Empty from "../../ui/Empty";
import TruncateText from "../../utils/TruncateText";
import toLocaleDateString from "../../utils/toLocaleDateString";
import toPersianNumbersWithComma, {
  toPersianNumbers,
} from "../../utils/toPersianNumbers";
import Table from "../../ui/Table";
import ProjectRow from "./ProjectRow";
import { HiPlus } from "react-icons/hi";
import { useActionState, useState } from "react";
import Modal from "../../ui/Modal";
import CreateProjectForm from "./CreateProjectForm";

function ProjectTable({ open,onClose,title }) {
  const { isLoading, projects } = useOwnerProjects();
  const [isAddOpen, setIsAddOpen] = useState(false);

  if (isLoading) return <Loading />;
  if (!projects.length) return <Empty resourceName="پروژه " />;

  return (
    <>
    {/* add modal for button(add new project)...show and close modal... */}
    {isAddOpen && <Modal open={isAddOpen} onClose={()=>{setIsAddOpen(false)}} title="اضافه کردن پروژه جدید" > <CreateProjectForm/> </Modal>}
      <div className="flex justify-between items-center">
        <p className="font-bold text-secondary-600 text-lg">پروژه های شما</p>
        <button
          className="flex items-center justify-align btn btn--primary mb-6 py-2.5"
          onClick={() => setIsAddOpen(true)}
        >
          <HiPlus className="ml-1.5 flex" />
          <p>اضافه کردن پروژه</p>
        </button>
      </div>
      <>
        <Table>
          <Table.Header>
            <th>#</th>
            <th>عنوان پروژه</th>
            <th>دسته بندی</th>
            <th>بودجه</th>
            <th>ددلاین</th>
            <th>تگ ها</th>
            <th>فریلنسر</th>
            <th>وضعیت</th>
            <th>عملیات</th>
          </Table.Header>

          <Table.Body>
            {projects.map((project, index) => {
              return (
                <ProjectRow key={project._id} project={project} index={index} />
              );
            })}
          </Table.Body>
        </Table>
      </>
    </>
  );
}

export default ProjectTable;
