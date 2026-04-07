import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {useNavigate} from 'react-router-dom';
import { loginSchema } from '../validation/login-schema';
import { loginApiCall } from '../api/user-api';
export const useLogin= ()=>{
    const navigate =useNavigate();
    const {register,handleSubmit,formState:{errors}}=useForm({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email : "sample@example.com",
            password: ""
        }
    }
    );
    const doSubmit= async(formData)=>{
        console.log("Login Form Submit", formData);
        try{
        const response =await loginApiCall(formData);
        console.log('response is' , response);
        if(response.data.id){
            localStorage.email=response.data.email;
            alert("login Succesfully");
            navigate('/dashboard');
        }else{
            alert(response.data.message);
        }
    }catch(err){
        alert("login fails..");
        console.log('error', err)

    }
    }
    return {doSubmit,register,handleSubmit,errors};
}