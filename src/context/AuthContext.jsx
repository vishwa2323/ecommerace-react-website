import { createContext, useState ,useContext} from "react";

const AuthContext=createContext(null);
export default function AuthProvider({children}){
    const [user,setUser]=useState(localStorage.getItem("currentUserEmail")?{email:JSON.parse(localStorage.getItem("currentUserEmail"))}:null);
    function signup(email,password){
        // const users=[]; this is the why we created   new file for context because we want to store the users in local storage and not lose them when we refresh the page

        const users=JSON.parse(localStorage.getItem("users")) || [];
        if(users.find(u=>u.email===email)){
            
            return{success:false,error:"email already exists"};
        }
        const newuser={email,password};
        users.push(newuser);
        localStorage.setItem("users",JSON.stringify(users))
        localStorage.setItem("currentUserEmail",JSON.stringify(newuser.email))// we store the current user email in local storage to persist the login state even after refreshing the page
        setUser({email})// we dont want to store the password in the user state for security reasons
        return {success:true}
    }

    function login(email,password){
        const users=JSON.parse(localStorage.getItem("users")) || [];
        const user=users.find(u=>u.email===email && u.password===password)
        if(user){
            localStorage.setItem("currentUserEmail",JSON.stringify(user.email))
            setUser(user)
            return {success:true}
        }
        return {success:false,error:"Invalid email or password"}

    }
    function logout(){
        localStorage.removeItem("currentUserEmail")
        setUser(null)
    }
return <AuthContext.Provider value={{signup,user,logout,login}}>{children}</AuthContext.Provider>
}
export {AuthContext}

export function useAuth(){
   const context = useContext(AuthContext) 
    return context;
}