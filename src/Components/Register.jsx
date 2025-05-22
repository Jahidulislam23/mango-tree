import React, { use, useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { AuthContext } from '../context/AuthContext';
import Swal from 'sweetalert2';
import { updateProfile } from 'firebase/auth';


const Register = () => {
  const [name, setUsername] = useState("");
    const [photo, setImageUrl] = useState("");

    const {createUser,user,setUser} = use(AuthContext)
    const handleRegister = e =>{
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form)
        const {confirmPassword,email,password,...restFormData} = Object.fromEntries(formData.entries());
        // kaj vaki ase
        

        if(password.length < 6){
             const Toast = Swal.mixin({
                            toast: true,
                            position: "top-end",
                            showConfirmButton: false,
                            timer: 3000,
                            timerProgressBar: true,
                            didOpen: (toast) => {
                              toast.onmouseenter = Swal.stopTimer;
                              toast.onmouseleave = Swal.resumeTimer;
                            }
                          });
                          Toast.fire({
                            icon: "error",
                            title: "passWord must be euqal or greater then 6"
                          });
            return
        }
        
        if(!/[a-z]/.test(password)){
             const Toast = Swal.mixin({
                            toast: true,
                            position: "top-end",
                            showConfirmButton: false,
                            timer: 3000,
                            timerProgressBar: true,
                            didOpen: (toast) => {
                              toast.onmouseenter = Swal.stopTimer;
                              toast.onmouseleave = Swal.resumeTimer;
                            }
                          });
                          Toast.fire({
                            icon: "error",
                            title: "password must be contain lest one lower case letter"
                          });
            return
        }
        if(!/[A-Z]/.test(password)){
             const Toast = Swal.mixin({
                            toast: true,
                            position: "top-end",
                            showConfirmButton: false,
                            timer: 3000,
                            timerProgressBar: true,
                            didOpen: (toast) => {
                              toast.onmouseenter = Swal.stopTimer;
                              toast.onmouseleave = Swal.resumeTimer;
                            }
                          });
                          Toast.fire({
                            icon: "error",
                            title: "password must be contain lest one upper case letter"
                          });
            return
        }
         if(password !==confirmPassword){
            const Toast = Swal.mixin({
                          toast: true,
                          position: "top-end",
                          showConfirmButton: false,
                          timer: 3000,
                          timerProgressBar: true,
                          didOpen: (toast) => {
                            toast.onmouseenter = Swal.stopTimer;
                            toast.onmouseleave = Swal.resumeTimer;
                        }
                        });
                        Toast.fire({
                          icon: "error",
                          title: "password and confirm Password must be same"
                        });
          return
      }
      
        // const userProfile = {
        //     email,
        //     ...rest,
        // }
        // console.log(email,password,userProfile)

        // create user in the firebase
        createUser(email,password)
        
        .then(result=>{
            console.log(result.user);
            // const user = result.user;
            updateProfile(result.user,{displayName :name,photoURL:photo})
            console.log(photo,name)
            const userProfile={
                email,
                ...restFormData,
                creationTime: result.user?.metadata?.creationTime,
                lastSignInTime: result.user?.metadata?.lastSignInTime
            }
            // save profile info in the db
            fetch('http://localhost:5000/users',{
                method:'POST',
                headers:{
                    'content-type':'application/json'
                },
                body:JSON.stringify(userProfile)
            })
            .then(res=>res.json())
            .then(data=>{
                if(data.insertedId){
            const Toast = Swal.mixin({
            toast: true,
            position: "top-end",
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
            didOpen: (toast) => {
                toast.onmouseenter = Swal.stopTimer;
                toast.onmouseleave = Swal.resumeTimer;
            }
            });
            Toast.fire({
            icon: "success",
            title: "register successfully"
            });
                }
            })
        })
        .catch(error=>{
            console.log(error)
        })
    }
    // useEffect(() => {
    //   setUsername(localStorage.getItem("username") || "");
    //   setImageUrl(localStorage.getItem("imageUrl") || "");
    // }, []);
    const navigate = useNavigate();
    return (
           <div className="flex flex-col  max-w-md p-6 rounded-md mx-auto mt-[100px] sm:p-10 bg-gray-100 text-black">
	<div className="mb-8 text-center">
		<h1 className="my-3 text-4xl font-bold">Register</h1>
		<p className="text-sm text-black">Register to access your account</p>
	</div>
	<form onSubmit={handleRegister} className="space-y-12">
		<div className="space-y-4">
			<div>
				<label htmlFor="fullname" className="block mb-2 text-sm">Full Name</label>
				<input onChange={(e)=>setUsername(e.target.value)} type="fullname" name="fullname" id="fullname" placeholder="fullname" className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 text-black" />
			</div>
            <div>
            <div className="flex justify-between mb-2">
					<label htmlFor="photoURL" className="text-sm">Photo URL</label>
					
				</div>
				<input onChange={(e)=>setImageUrl(e.target.value)} type="photoURL" name="photoURL" id="photoURL" placeholder="photoURL" className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 text-black" />
			</div>
			<div>
				<label htmlFor="email" className="block mb-2 text-sm">Email address</label>
				<input type="email" name="email" id="email" placeholder="email" className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 text-black" />
			</div>
			<div>
				<div className="flex justify-between mb-2">
					<label htmlFor="password" className="text-sm">Password</label>
				</div>
				<input type="password" name="password" id="password" placeholder="password" className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 text-black" />
			</div>
			<div>
				<div className="flex justify-between mb-2">
					<label htmlFor="confirmPassword" className="text-sm"> confirm Password</label>
				</div>
				<input type="confirmPassword" name="confirmPassword" id="confirmPassword" placeholder="confirmPassword" className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 text-black" />
			</div>
			
		</div>
		<div className="space-y-2">
			<div>

                <button onClick={()=>navigate("/home")} type="submit" className="w-full px-8 py-3 font-semibold rounded-md bg-violet-600 text-gray-50">Register</button>
			</div>
			<p className="px-6 text-sm text-center dark:text-gray-600">Don't have an account yet?
				<NavLink to='/login' rel="noopener noreferrer" href="#" className="hover:underline text-red-600">Log In</NavLink>
			</p>
		</div>
	</form>
</div>
    );
};

export default Register;