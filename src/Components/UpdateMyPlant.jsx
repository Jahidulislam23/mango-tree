import React from "react";
import { useLoaderData } from "react-router";
import Swal from "sweetalert2";


const UpdateMyPlant = () => {
    const {_id,photo,plan,description,health} = useLoaderData();
    
    // const plant = useLoaderData();
    // console.log(plant)
        const handleUpdateTree = e =>{
            e.preventDefault();
            const form = e.target;
            const formData = new FormData(form)
            const updateTree = Object.fromEntries(formData.entries())
            console.log(updateTree)

            // send update the tree
            fetch(`http://localhost:5000/mango/${_id}`,{
                method:'PUT',
                headers:{
                    'content-type':'application/json'
                },
                body:JSON.stringify(updateTree)
            })
            .then(res=>res.json())
            .then(data=>{
                if(data.modifiedCount){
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
                title: "tree update successfully"
                });
                }
            })

        }
  return (

    <div className='p-24'>
                <div className='p-12 text-center'>
                    <h1 className='text-5xl font-bold'>Update Plant Tree</h1>
                </div>
                <form onSubmit={handleUpdateTree}>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                    <label className="label">Plant Name</label>
                    <input type="text" name='plan' defaultValue={plan} className="input w-full" placeholder="Plant Name" />
                    </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                    <label className="label">Description</label>
                    <input type="text" name='description' defaultValue={description} className="input w-full" placeholder="Description" />
                    </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                    <label className="label">Health Status</label>
                    <input type="text" name='health' defaultValue={health} className="input w-full" placeholder="Health Status" />
                    </fieldset>
                    </div>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4 my-6">
                    <label className="label">Photo</label>
                    <input type="photo" name='photo' defaultValue={photo} className="input w-full" placeholder="photo" />
                    </fieldset>
                    <input className='btn w-full' type="submit" value="update Tree" />
                </form>
            </div>
  );
};

export default UpdateMyPlant;
