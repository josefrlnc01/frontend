import { Link, Navigate, useNavigate, useParams  } from "react-router-dom"
import { getProjectById } from "@/api/ProjectApi"
import { useQuery } from "@tanstack/react-query"
import AddTaskModal from "@/components/tasks/AddTaskModal"
import ShowTasks from "@/components/tasks/ShowTasks"
import TaskModalDetails from "@/components/tasks/TaskModalDetails"
import { useAuth } from "@/hooks/useAuth"

export default function ProjectDetails() {
  const params = useParams()
  const projectId = params.projectId!
    const navigate = useNavigate()
  const { data,  isLoading, isError } = useQuery({
      queryKey : ['project', projectId],
      queryFn : () => getProjectById(projectId),
      retry : false
    })
   
 

  if (isLoading) return 'Cargando...'

  if (isError) return <Navigate to={'/404'}/>

  if (data) return (
    <>
    <h1 className="text-5xl text-center font-black">{data.projectName}</h1>
    <p className="text-2xl font-light text-gray-500 mt-5">{data.description}</p>
   
     <nav className="my-5 flex gap-3">
        <button 
        onClick={() => navigate('?newTask=true')}
        type="button"
        className="bg-blue-500 rounded-sm p-4 m-auto text-white text-xl cursor-pointer transition-colors"
        >
            Agregar Tarea
        </button>

        <Link 
        className="bg-blue-800 rounded-sm p-4 m-auto text-white text-xl cursor-pointer transition-colors"
        to={`team`}>Colaboradores</Link>
    </nav>
    <ShowTasks
    tasks={data.tasks}
    />
   
    <AddTaskModal/>
    <TaskModalDetails/>
    </>
  )
}
