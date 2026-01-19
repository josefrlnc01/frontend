import { isAxiosError } from "axios";
import { userSchema, type ForgotPasswordForm, type NewPasswordForm, type RequestConfirmationCodeForm, type TokenConfirmation, type UserLoginForm, type UserRegistrationForm } from "../types";
import api from "@/lib/axios";



export async function createAccount (formData : UserRegistrationForm) {
    try {
        const url = '/auth/create-account'
        const {data} = await api.post(url, formData)
        console.log(data)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.message) {
            throw new Error(error.response?.data.error)
        }   
    }
}


export async function confirmAccount (formData: TokenConfirmation) {
    try {
        const url = '/auth/confirm-account'
        const {data} = await api.post<string>(url, formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}



export async function requestConfirmationCode (code : RequestConfirmationCodeForm) {
    try {
        const url = '/auth/request-code'
        const {data} = await api.post<string>(url, code)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}


export async function authenticateAccount (formData : UserLoginForm) {
    try {
        const url = '/auth/login'
        const {data} = await api.post(url,formData)
        localStorage.setItem('AUTH_TOKEN', data)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}


export async function forgotPassword (formData : ForgotPasswordForm) {
    try {
        const url = '/auth/forgot-password'
        const {data} = await api.post<string>(url, formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}


export async function updatePasswordWithToken ({formData, token}: {formData : NewPasswordForm, token : TokenConfirmation['token']}) {
    try {
        const url = `/auth/update-password/${token}`
        const {data} = await api.post<string>(url, formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}


export async function validateToken (formData : TokenConfirmation) {
    try {
        const url = '/auth/validate-token'
        const {data} = await api.post<string>(url, formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
} 

export async function getUser () {
    try {
        const url = '/auth/user'
        const {data} = await api.get(url)
        const response = userSchema.safeParse(data)
        if (response.success) {
            return response.data
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
} 