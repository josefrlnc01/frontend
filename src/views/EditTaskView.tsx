import { getTaskById } from "@/api/TaskApi"
import EditTaskForm from "@/components/tasks/EditTaskForm";

import { useQuery } from "@tanstack/react-query"
import { useParams } from "react-router-dom"

export default function EditTaskView() {
    const params = useParams();
    const taskId = params.taskId!;
    const projectId = params.projectId!;
    
    const {data, isLoading, isError} = useQuery({
        queryKey : ['editTask', taskId],
        queryFn : () => getTaskById({taskId, projectId})
    })

    if (isLoading) return 'Cargando...'
    if (isError) return '/404'
    if (data) return <EditTaskForm data={data}/>
  
}
