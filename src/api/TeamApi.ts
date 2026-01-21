import { isAxiosError } from "axios";

import { projectTeamSchema, teamMembersSchema, type Project, type TeamMember, type TeamMemberForm } from "../types";
import api from "@/lib/axios";


export async function findUserByEmail ({projectId, formData} : {projectId : Pick<Project, '_id'>, formData : TeamMemberForm } ) {
    try {
        const url = `/projects/${projectId._id}/team/find`
        const {data} = await api.post(url, formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}


export async function addMemberToProject ({projectId, id} : {projectId : Pick<Project, '_id'>, id : Pick<TeamMember, '_id'>}) {
    try {
        const url = `/projects/${projectId._id}/team`
        const {data} = await api.post(url, { id: id._id })
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}


export async function getProjectTeam (projectId : Project['_id']) {
    try {
        const url = `/projects/${projectId}/team`
        const {data} = await api.get(url)
        const response = projectTeamSchema.safeParse(data)
        if (response.success) {
            return response.data
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}


export async function deleteMemberById ({projectId, userId} : {projectId : Project['_id'], userId : TeamMember['_id']} ) {
    try {
        const url = `/projects/${projectId}/team/${userId}`
        const {data} = await api.delete<string>(url)
        return data
        
    }  catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}