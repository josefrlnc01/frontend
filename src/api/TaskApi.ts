import { taskSchema, type Project,  type Task,  type TaskFormData } from "../types"
import { isAxiosError } from "axios"
import api from "@/lib/axios"

export type TaskProps = {
    formData : TaskFormData,
    projectId : Project['_id'],
    taskId : Task['_id'],
    status : Task['status']
}

export const createTask = async ({formData, projectId} : Pick<TaskProps, 'formData' | 'projectId'>) => {
    try {
        const {data} = await api.post(`/projects/${projectId}/tasks`, formData) 
        console.log(data)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response){
            throw new Error(error.response.data.error)
        }
    }
}


export const getTasks = async (projectId : Pick<TaskProps, 'projectId'> ) => {
    try {
        const { data } = await api.get(`/projects/${projectId}/tasks`)
        
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}



export const getTaskById = async ({taskId, projectId }: Pick<TaskProps, 'taskId' | 'projectId'>) => {
    try {
        const {data} = await api.get(`/projects/${projectId}/tasks/${taskId}`)
        const response = taskSchema.safeParse(data)
        
        if (response.success) {
            return response.data
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}


export const updateTask = async ({formData, projectId, taskId} : TaskProps) => {
    try {
        const {data} = await api.put(`/projects/${projectId}/tasks/${taskId}`, formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}




export const deleteTask = async ({taskId, projectId }: Pick<TaskProps, 'taskId' | 'projectId'>) => {
    try {
        const {data} = await api.delete(`/projects/${projectId}/tasks/${taskId}`)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}


export const updateStatus = async ({taskId, projectId, status }: Pick<TaskProps, 'taskId' | 'projectId' | 'status'>) => {
    try {
        const url = `/projects/${projectId}/tasks/${taskId}/status`
        const {data} = await api.post<string>(url, {status})
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}