import type { Project, TeamMember } from "../types";

export function isManager (userId : TeamMember['_id'], managerId : Project['manager']) {
    return userId === managerId._id
}