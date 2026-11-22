import React, { useState } from "react";
import Table from "../../ui/Table";
import toPersianNumbersWithComma, {
  toPersianNumbers,
} from "../../utils/toPersianNumbers";
import toLocaleDateString from "../../utils/toLocaleDateString";
import TruncateText from "../../utils/TruncateText";
import { TbPencilMinus } from "react-icons/tb";
import { HiOutlineTrash } from "react-icons/hi";
import Modal from "../../ui/Modal";
import ConfirmDelete from "../../ui/ConfirmDelete";
import UseRemoveProject from "./useRemoveProject";

function ProjectRow({ project, index }) {
  // state for close and open edit icons and modal....
  const [isEditOpen, setIsEditOpen] = useState(false);
  // state for colse and open trash icons and modal...
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  // custom-hook link backend to react-query delete project with button confirm....
  const {removeProject, isDeleting} = UseRemoveProject();

  return (
    <Table.Row key={project._id}>
      <td>{toPersianNumbers(index + 1)}</td>
      <td>{TruncateText(project.title, 30)}</td>
      <td>{project.category.title}</td>
      <td>{toPersianNumbersWithComma(project.budget)}</td>
      <td>{toLocaleDateString(project.deadline)}</td>
      <td>
        <div className="flex flex-wrap items-center gap-2 max-w-[200px]">
          {project.tags.map((tag) => (
            <span className="badge badge--secondary" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </td>
      <td>{project.freelancer?.name || "-"}</td>
      <td>
        {project.status === "OPEN" ? (
          <span className="badge badge--success">باز</span>
        ) : (
          <span className="badge badge--danger">بسته</span>
        )}
      </td>
      <td>
        <div className="flex items-center gap-x-4">
          <>
            <button onClick={() => setIsEditOpen(true)}>
              <TbPencilMinus className="w-5 h-5 text-primary-900" />
            </button>
            <Modal
              open={isEditOpen}
              title={`ویرایش ${project.title}`}
              onClose={() => {
                setIsEditOpen(false);
              }}
            >
              this is modal
            </Modal>
          </>
          <>
            <button onClick={() => setIsDeleteOpen(true)}>
              <HiOutlineTrash className="w-5 h-5 text-error" />
            </button>
            <Modal
              open={isDeleteOpen}
              title={`حذف ${project.title}`}
              onClose={() => {
                setIsDeleteOpen(false);
              }}
            >
              <ConfirmDelete resourceName={project.title} onClose={()=>setIsDeleteOpen(false)}
                onConfirm={()=>{removeProject(project._id,{
                  onSuccess:()=>setIsDeleteOpen(false)
                })
                }}
                disabled={false}
              />
            </Modal>
          </>
        </div>
      </td>
    </Table.Row>
  );
}

export default ProjectRow;
