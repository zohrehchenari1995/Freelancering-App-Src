import {  useMutation, useQueryClient } from "@tanstack/react-query";
import { removeProjectApi } from "../../services/projectService";
import {toast} from "react-hot-toast";

export default function UseRemoveProject(){
  // for update all project after delete project...
  const queryClient = useQueryClient();

    const {mutate:removeProject, isPending:isDeleting} =  useMutation({
    mutationFn: removeProjectApi,
    onSuccess:(data)=>{
      toast.success(data.message)

  // for update all project after delete project...
      queryClient.invalidateQueries({
        queryKey:["owner-projects"]
      })
    },

    onError:(err)=>{
       toast.error(err?.response?.data?.message)
    }
  })
  return {removeProject,isDeleting}
}
