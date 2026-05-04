import { createContext,useContext,useEffect,useState } from "react";
import API from "../api/axios"
const  AuthContext = createContext();

export const AuthProvider = ({children}) =>{
    const[user,setUser] = useState(null);
    const[loading,setLoading]=useState(true);
    useEffect(()=>{
       const checkAuth = async()=>{
         try{
             const {data} = await API.get("/auth/me");
             setUser(data);
         }catch(error){
             setUser(null);
         }finally{
            setLoading(false);
         }
       };
       checkAuth();
    },[]);

    const register = async(name,email,password)=>{
        const {data} = await API.post('/auth/register',{name,email,password});
        setUser(data);
    };
    const login = async(email,password)=>{
        const {data} = await API.post('/auth/login',{email,password});
        setUser(data);
    };
    const logout=async()=>{
       await API.post('/auth/logout');
       setUser(null);
    };
    return(
      <AuthContext.Provider value={{user,loading,register,login,logout}}>
        {children}
      </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);