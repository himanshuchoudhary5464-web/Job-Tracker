import { createContext,
    useState,
    useMemo,
     useCallback,
     useEffect ,
     useContext

} from 'react'

import api from '../api/axios'
import { Children } from 'react'
import { useSyncExternalStore } from 'react'
const AuthContext= createContext(null)


export const AuthProvider=({children})=>
{
    const [user, setuser] = useState(null)
    const [loading, setloading] = useState(true)

    useEffect(() => {
        let ismount=true;
        async function checkAuth() {
            
            try{
                const response= await api.get('/auth/me')
                
                if(ismount)
                {
                    setuser(response.data.user)
                }

            }catch(err)
            {
                if(ismount)
                {
                    setuser(null)
                }
            }
            finally{
                if(ismount)
                {
                    setloading(false)
                }
            }
        }
        checkAuth()

        return function(){
            ismount=false;
        };
    }, [])

    const login =useCallback(async (credential) =>{
        const response= await api.post('/auth/login',credential)
        const loggedInUser= response.data.user
        setuser(loggedInUser)
        return loggedInUser
        
    },[])

    const register=useCallback(
        async(credential) => {
       
         const response=await api.post('/auth/register',credential)
      
         const newuser=response.data.user
         setuser(newuser)
         return newuser   
        },
        []
    )

    const logout=useCallback(
        async() => {
            try{
                await api.post('/auth/logout')

            }
            catch(err)
            {
                console.error("not able to logout",err)
            }
            finally{
                setuser(null)
            }
        },
        []
    )

    const value=useMemo(()=>({
        user,loading,
        isAuthenticated:Boolean(user),
        login,
        register,
        logout, 
    }),[user,loading,login,register,logout])
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth=()=>{
    const context = useContext(AuthContext)
    if(!context)
    {
        throw new Error("useAuth must be used inside an AuthProvider")
    }
    return context
}
