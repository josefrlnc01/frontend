
import AddMemberModal from '@/components/projects/AddMemberModal'
import { Link, useNavigate, useParams } from 'react-router-dom'

export default function ProjectTeamView() {
    const navigate = useNavigate()
    const params = useParams()
    const projectId = params.projectId!
  return (
    <>
      <h1 className="text-5xl text-center font-black">Administra los miembros de equipo</h1>
    <p className="text-2xl font-light text-gray-500 mt-5">Miembros del proyecto</p>
     <nav className="my-5 flex gap-3">
        <button 
        onClick={() => navigate(location.pathname + '?addMember=true')}
        type="button"
        className="bg-blue-500 rounded-sm p-4 m-auto text-white text-xl cursor-pointer transition-colors"
        >
            Agregar Colaborador
        </button>

        <Link 
        to={`/projects/${projectId}`}
         className="bg-blue-800 rounded-sm p-4 m-auto text-white text-xl cursor-pointer transition-colors"
        >
        Volver a proyecto
        </Link>
    </nav>
    <AddMemberModal/>
    </>
  )
}
