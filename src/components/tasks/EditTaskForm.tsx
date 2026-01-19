import { type TaskFormData } from '@/types/index'
import { useForm } from 'react-hook-form'

import { Link, useNavigate, useParams } from 'react-router-dom'
import TaskForm from './TaskForm'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateTask } from '@/api/TaskApi'
import { toast } from 'react-toastify'

 type EditTaskFormProps = {
    data : TaskFormData
 }


export default function EditTaskForm({data} : EditTaskFormProps) {
    const params = useParams()
    const queryClient = useQueryClient()
    const navigate = useNavigate()
    const taskId = params.taskId!
    const projectId = params.projectId!
    const initialValues = {
        taskName : data.taskName,
        description :data.description
    }

    const {register, handleSubmit, formState : {errors}} = useForm({
        defaultValues:initialValues
    })

    const {mutate} = useMutation({
        mutationFn : updateTask,
        onError : (error) => {
            toast.error(error.message)
        }, 
        onSuccess : (data) => {
            toast.success(data)
            queryClient.invalidateQueries({queryKey : ['editTask']})
            navigate(`/projects/${projectId}`)
        }
    })



    const handleForm = (formData : TaskFormData) => {
        const data = {
            formData,
            taskId,
            projectId
        }
        mutate(data)
    }

  return (
          <>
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
        <TaskForm
        errors={errors}
        register={register}
        />
        <input
        
        type="submit"
        className="bg-blue-500 p-2 w-full text-white text-center rounded-sm cursor-pointer"
        value={'Actualizar tarea'}
        />
      </form>
      </div>
          </>
      )
}
