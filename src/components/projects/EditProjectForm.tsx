import type { ProjectFormData } from "@/types/index"
import ProjectForm from "./ProjectForm"
import { Link, useParams } from "react-router-dom"
import {useForm} from "react-hook-form"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"
import { editProjectById } from "@/api/ProjectApi"

type EditProjectFormProps = {
    data : ProjectFormData
}

export default function EditProjectForm ({data }: EditProjectFormProps) {
    const params = useParams()
    const queryClient = useQueryClient()
    const projectId = params.projectId!
    const navigate = useNavigate()
    const initialValues : ProjectFormData = {
            projectName : data.projectName,
            clientName : data.clientName,
            description : data.description
        }
    const {register, handleSubmit, formState : {errors}} = useForm({defaultValues : initialValues})

    

    const {mutate} = useMutation({
      mutationFn : editProjectById,
      onError : (error) => {
        console.log(error)
      },
      onSuccess : (data) => {
        queryClient.invalidateQueries({queryKey : ['projects']})
         queryClient.invalidateQueries({queryKey : ['editProject']})
        toast.success(data)
        navigate('/');
      }
    })

    const handleForm = (formData : ProjectFormData) => {
        const data = {
            formData,
            projectId
        }
        mutate(data)
    }


  return (
      <div className="max-w-3xl mx-auto flex flex-col">
    <h1 className='text-5xl font-black'>Editar proyecto</h1>
      <p className='font-light text-2xl text-gray-500 mt-5'>Rellena el siguiente formulario para editar un proyecto</p>
      <div className='my-7 self-end'>
        <Link
      className='p-4 bg-blue-600 text-white rounded-sm'
      to='/'
      >Volver a inicio</Link>
      </div>
      <form
      className="mt-10 shadow-lg p-8 bg-white rounded-lg"
      onSubmit={handleSubmit(handleForm)}
      >
        <ProjectForm
        errors={errors}
        register={register}
        />
        <input
        
        type="submit"
        className="bg-blue-500 p-2 w-full text-white text-center rounded-sm cursor-pointer"
        value={'Crear proyecto'}
        />
      </form>
      </div>
  )
}
