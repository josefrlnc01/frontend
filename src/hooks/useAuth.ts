import { getUser } from "@/api/AuthApi"
import { useQuery } from "@tanstack/react-query"

//hook para que el usuario acceda a su contenido
export const useAuth = () => {
    const {data, isError, isLoading} = useQuery({
        queryKey : ['user'],
        queryFn : getUser,
        retry: 1,
        refetchOnWindowFocus : false
    })

    return {data, isError, isLoading}
}