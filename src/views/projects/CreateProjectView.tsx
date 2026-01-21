import { Link, useNavigate } from "react-router-dom"
import {useForm} from "react-hook-form"
import ProjectForm from "@/components/projects/ProjectForm"
import type { ProjectFormData } from "@/types/index"
import { createProject } from "@/api/ProjectApi.ts"
import {toast} from 'react-toastify'
import { useMutation } from "@tanstack/react-query"



export default function CreateProjectView() {
    const navigate = useNavigate()
    const initialValues : ProjectFormData = {
        projectName : '',
        clientName : '',
        description : ''
    }
    

    const {register, handleSubmit, formState : {errors}} = useForm({defaultValues : initialValues})

    const mutation = useMutation({
      mutationFn : createProject,
      onError : (error) => {
        throw error
      },
      onSuccess : (data) => {
        
        toast.success(data)
        navigate('/');
      }
    })

    const handleForm = async (formData : ProjectFormData) => {
        mutation.mutate(formData)
    }

    
  return (
    <>
    <div className="max-w-3xl mx-auto flex flex-col">
    <h1 className='text-5xl font-black '>Crear proyecto</h1>
      <p className='font-light text-2xl text-gray-500 mt-5'>Rellena el siguiente formulario para crear un proyecto</p>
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
    </>
  )
}
