import z from 'zod';

export const authSchema = z.object({
    name : z.string(),
    email : z.string(),
    password : z.string(),
    password_confirmation : z.string(),
    token : z.string()
})
export const userSchema = authSchema.pick({
    name:true,
    email:true
}).extend({
    _id: z.string()
})

export const projectSchema = z.object({
    _id : z.string(),
    projectName : z.string(),
    clientName : z.string(),
    description : z.string(),
    manager : userSchema.pick({_id : true})
})


export const dashboardProjectSchema = z.array(
    projectSchema.pick({
        _id : true,
        projectName : true,
        clientName : true,
        description : true,
        manager : true
    })
)



type Auth = z.infer<typeof authSchema>
export type UserLoginForm = Pick<Auth, 'email' | 'password'>

export type UserRegistrationForm = Pick<Auth, 'name' | 'email' | 'password' | 'password_confirmation'>
export type RequestConfirmationCodeForm = Pick<Auth, 'email'>
export type ForgotPasswordForm = Pick<Auth, 'email'>
export type NewPasswordForm = Pick<Auth, 'password' | 'password_confirmation'>

export type TokenConfirmation = Pick<Auth, 'token'>



export type User = z.infer<typeof userSchema>


export const taskStatusSchema = z.enum(['pending' , 'onHold', 'inProgress', 'underReview', 'completed'])

export type taskStatus = z.infer<typeof taskStatusSchema>

export const taskSchema = z.object({
    _id : z.string(),
    taskName : z.string(),
    description : z.string(),
    project : z.string(),
    status : taskStatusSchema,
    createdAt : z.string(),
    updatedAt : z.string()
})

export type Task = z.infer<typeof taskSchema>
export type TaskFormData = Pick<Task, 'taskName' | 'description'>



export type Project = z.infer<typeof projectSchema>

export type ProjectFormData = Pick<Project, 'projectName' | 'clientName' | 'description'>


const teamMemberSchema = userSchema.pick({
    name : true,
    email : true,
    _id : true
})
export const teamMembersSchema = z.array(teamMemberSchema)
export type TeamMember = z.infer<typeof teamMemberSchema>
export type TeamMemberForm = Pick<TeamMember, 'email'>

export const projectTeamSchema = z.object({
    manager: projectSchema.shape.manager,
    team: teamMembersSchema
})
export type ProjectTeam = z.infer<typeof projectTeamSchema>