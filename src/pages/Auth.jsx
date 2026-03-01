import { useState, useContext } from 'react'
import {useForm} from 'react-hook-form'
import { AuthContext,useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
export default function Auth(){
    const [mode,setMode]=useState("signup")
    const[error,setError]=useState(null)
    const {register,handleSubmit,formState:{errors}}=useForm()
    // const {signup,login}=useContext(AuthContext);
    const {signup,login}=useAuth()    // we can use the useAuth hook to get the signup and login functions from the AuthContext instead of using the useContext hook directly in this component
    const navigate=useNavigate()
    function onSubmit(data){
        setError(null);// we reset the error state before trying to signup or login to clear any previous errors    
        let result;
        if(mode==='signup')
        result=signup(data.email,data.password);
        else{
            result=login(data.email,data.password);
        }
        
        if(!result.success){
            setError(result.error)
        }else{
            navigate("/")
        }
    }
    return(
        <div className="page">
            <div className="container">
                <div className="auth-container">
                    {/* {user && <p>user logged in : {user.email}</p>}
                    <button className='btn btn-primary' onClick={()=>logout()}>logout</button> */}// we can remove this code because we already have the logout button in the navbar and we can see the user email in the navbar as well
                    <h1 className="page-title">{mode==="signup"?"Sign up":"Login"}</h1>
                    <form action="" className="auth-form" onSubmit={handleSubmit(onSubmit)}>
                        {error && <div className="error">{error}</div>}
                        <div className="form-group">
                            <label className="form-label" htmlFor="email" >Email</label>
                            <input type="email" className="form-input" id="email"{...register('email',{required:"Email is required"})}/>
                        {errors.email&& <span className='form-error'>{errors.email.message}</span>}
                        </div>
                        <div className="form-group">

                            <label className="form-label" htmlFor="password" >password</label>
                            <input type="password" className="form-input" id="password" {...register("password", {required:"Password is required",minLength:{value:6,message:"Password must have 6 characters"},maxLength:{value:12,message:"Password must be less than 12 characters"}})} />
                            {errors.password&& <span className='form-error'>{errors.password.message}</span>}
                        </div>
                        <button className="btn btn-primary large" type="submit">{mode==="signup"?"Sign up":"Login"}</button>
                    </form>
                    <div className="auth-switch">
                      {mode==="signup" ?  (<p>Already have an account?{""} <span className="auth-link" onClick={()=>setMode("login")}>Login</span></p> ):( <p>you dont have account Signup {""} <span className="auth-link" onClick={()=>setMode("signup")}>Signup</span></p>)}
                    </div>
                </div>
            </div>
        </div>
    )
}