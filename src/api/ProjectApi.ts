import api from "@/lib/axios";
import {type Project, type ProjectFormData } from "@/types/index";
import { isAxiosError } from "axios";
import { dashboardProjectSchema } from "@/types/index";

export async function createProject ( formData : ProjectFormData) {
    try {
        const { data } = await api.post('/projects', formData);
        return data.message
    } catch (error) {
        if (isAxiosError(error) && error.response) {
                throw new Error(error.response.data.error)
            }
    }
}


export async function getProjects () {
    try {
        const { data } = await api.get('/projects');
        console.log('API response data:', data);
        const result = dashboardProjectSchema.safeParse(data);
        console.log('Validation result:', result);
        if (result.success) {
            return result.data;
        }
        
    } catch (error) {
        console.log('API error:', error);
        if (isAxiosError(error) && error.response) {
                throw new Error(error.response.data.error)
            }
        throw error;
    }
}



export async function getProjectById (projectId : Project['_id']) {
    try {
        const { data } = await api.get(`/projects/${projectId}`);
        return data
    } catch (error) {
        console.error(error)
    }
}

type ProjectAPIType = {
    formData : ProjectFormData,
    projectId : Project['_id']
}
export async function editProjectById ({formData, projectId} : ProjectAPIType) {
    try {
        const { data } = await api.put(`/projects/${projectId}`, formData);
        return data
    } catch (error) {
        console.error(error)
    }
}


export async function deleteProject (projectId : Project['_id']) {
    try {
        const { data } = await api.delete<string>(`/projects/${projectId}`);
        return data
    } catch (error) {
        console.error(error)
    }
}