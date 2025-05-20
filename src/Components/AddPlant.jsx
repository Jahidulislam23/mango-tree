import React from 'react';
import Swal from 'sweetalert2';

const AddPlant = () => {

    const handleAddTree = e =>{
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const newTree = Object.fromEntries(formData.entries())
        console.log(newTree);
        // send tree data to the db
        fetch('http://localhost:5000/mango',{
            method:'POST',
            headers:{
                'content-type':'application/json'
            },
            body:JSON.stringify(newTree)
        })
        .then(res=>res.json())
        .then(data=>{
            if(data.insertedId){
                console.log('added the successfully. ')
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
                            title: "Added the successfully"
                            });
            }
        })
    }
    return (
        <div className='p-24'>
            <div className='p-12 text-center'>
                <h1 className='text-5xl font-bold'>Add Plant Tree</h1>
            </div>
            <form onSubmit={handleAddTree}>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                <label className="label">Plant Name</label>
                <input type="text" name='plan' className="input w-full" placeholder="Plant Name" />
                </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                <label className="label">Category</label>
                <input type="text" name='category' className="input w-full" placeholder="Category" />
                </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                <label className="label">Description</label>
                <input type="text" name='description' className="input w-full" placeholder="Description" />
                </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                <label className="label">Watering Frequency</label>
                <input type="text" name='watering' className="input w-full" placeholder="Watering Frequency" />
                </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                <label className="label">Health Status</label>
                <input type="text" name='health' className="input w-full" placeholder="Health Status" />
                </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                <label className="label">User Emai</label>
                <input type="email" name='email' className="input w-full" placeholder="User Emai" required/>
                </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                <label className="label">User Name</label>
                <input type="text" name='name' className="input w-full" placeholder="User Name" />
                </fieldset>
                </div>
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4 my-6">
                <label className="label">Photo</label>
                <input type="photo" name='photo' className="input w-full" placeholder="photo" />
                </fieldset>
                <input className='btn w-full' type="submit" value="Add Tree" />
            </form>
        </div>
    );
};

export default AddPlant;