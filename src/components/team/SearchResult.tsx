import { addMemberToProject } from '@/api/TeamApi'
import type { TeamMember} from '@/types/index'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'

type SearchResultProps = {
    user : TeamMember,
    reset : () => void
}

export default function SearchResult({user, reset} : SearchResultProps) {
    const navigate = useNavigate()
    const params = useParams()
    const queryClient = useQueryClient()
    const projectId = params.projectId!
    const {mutate} = useMutation({
        mutationFn : addMemberToProject,
        onError : (error) => {
            toast.error(error.message)
        },
        onSuccess : (data) => {
            toast.success(data)
            reset()
            navigate(location.pathname, {replace : true})
            queryClient.invalidateQueries({queryKey : ['projectTeam', projectId]})
        }
    })

    const handleAddUser =  () => {
        const data = {
            projectId: { _id: projectId },
            id : { _id: user._id }
        }
        mutate(data)
    }

  return (
    <>
        <p className='mt-10 text-center bold'>Resultado:</p>
        <div className='flex justify-between items-center'>
            <p className='bg-purple-800 p-5'>{user.name}</p>
            <button
            onClick={handleAddUser}
            className='text-purple-600 hover:text-purple-200 px-10 py-3 font-bold'>
                Agregar Usuario
            </button>
        </div>
    </>
  )
}

