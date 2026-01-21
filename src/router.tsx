import {BrowserRouter, Routes, Route} from 'react-router-dom'
import AppLayout from '@/layouts/AppLayout'
import DashboardView from '@/views/DashboardView'
import CreateProjectView from './views/projects/CreateProjectView'
import EditProjectView from './views/EditProjectView'
import ProjectDetails from './views/ProjectDetails'
import EditTaskView from './views/EditTaskView'
import AuthLayout from './layouts/AuthLayout'
import LoginView from './auth/LoginView'
import RegisterView from './auth/RegisterView'
import ConfirmAccountView from './auth/ConfirmAccountView'
import RequestCodeView from './auth/RequestCodeView'
import NewPasswordView from './auth/NewPasswordView'
import ForgotPasswordView from './auth/ForgotPasswordView'
import ProjectTeamView from './views/ProjectTeamView'


export default function Router (){
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<AppLayout/>}>
                    <Route path='/' element={<DashboardView/>} index/>
                    <Route path='/projects/create' element={<CreateProjectView/>}/>
                    <Route path='/projects/:projectId' element={<ProjectDetails/>}/>
                    <Route path='/projects/:projectId/edit' element={<EditProjectView/>}/>
                    <Route path='/projects/:projectId/tasks/:taskId/edit' element={<EditTaskView/>}/>
                    <Route path='/projects/:projectId/team' element={<ProjectTeamView/>}/>
                </Route>

                <Route element={<AuthLayout/>}>
                    <Route path='/auth/login' element={<LoginView/>}/>
                    <Route path='/auth/register' element={<RegisterView/>}/>
                    <Route path='/auth/confirm-account' element={<ConfirmAccountView/>}/>
                    <Route path='/auth/request-code' element={<RequestCodeView/>}/>
                    <Route path='/auth/forgot-password' element={<ForgotPasswordView/>}/>
                    <Route path='/auth/new-password' element={<NewPasswordView/>}/>
                </Route>
            </Routes>
        </BrowserRouter>
    )
}