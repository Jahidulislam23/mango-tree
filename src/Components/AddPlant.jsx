import React, { use, useState } from 'react';
import DatePicker from 'react-datepicker';
import Swal from 'sweetalert2';
import "react-datepicker/dist/react-datepicker.css";
import { AuthContext } from '../context/AuthContext';

const AddPlant = () => {
    const {user} = use(AuthContext)
    const [startDate, setStartDate] = useState(new Date());
    const [startDateTime, setStartDateTime] = useState(new Date());
    const [category, setCategory] = useState();
    const [careLevel, setCareLevel] = useState();
    console.log(careLevel)
    // const handleSort = (type) => {
    //     setSort(type)
    //     if(type==="himsagar tree"){
    //         const sortedByPage = [...readList].sort((a,b)=>a.totalPages-b.totalPages)
    //         setReadList(sortedByPage)
    //     }
    //     if(type==="langra tree"){
    //         const sortByRatings = [...readList].sort((a,b)=>a.rating-b.rating);
    //         setReadList(sortByRatings)
    //     }
    //     if(type==="fazli tree"){
    //         const sortByRatings = [...readList].sort((a,b)=>a.rating-b.rating);
    //         setReadList(sortByRatings)
    //     }
    //     if(type==="marapali tree"){
    //         const sortByRatings = [...readList].sort((a,b)=>a.rating-b.rating);
    //         setReadList(sortByRatings)
    //     }
    //     if(type==="gopalbhog tree"){
    //         const sortByRatings = [...readList].sort((a,b)=>a.rating-b.rating);
    //         setReadList(sortByRatings)
    //     }
    //     if(type==="lakshmanbhog tree"){
    //         const sortByRatings = [...readList].sort((a,b)=>a.rating-b.rating);
    //         setReadList(sortByRatings)
    //     }
    //     if(type==="ashwina tree"){
    //         const sortByRatings = [...readList].sort((a,b)=>a.rating-b.rating);
    //         setReadList(sortByRatings)
    //     }
    //     if(type==="banganapali tree"){
    //         const sortByRatings = [...readList].sort((a,b)=>a.rating-b.rating);
    //         setReadList(sortByRatings)
    //     }
    // }
    // const handleSortTree = (type)=>{
    //     setSorts(type)
    //     if(type==="easy"){
    //         const sortedByPage = [...readLists].sort((a,b)=>a.totalPages-b.totalPages)
    //         setReadLists(sortedByPage)
    //     }
    //     if(type==="moderate"){
    //         const sortedByPage = [...readLists].sort((a,b)=>a.totalPages-b.totalPages)
    //         setReadLists(sortedByPage)
    //     }
    //     if(type==="difficult"){
    //         const sortedByPage = [...readLists].sort((a,b)=>a.totalPages-b.totalPages)
    //         setReadLists(sortedByPage)
    //     }

    // }

    const handleAddTree = e =>{
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const newTree = Object.fromEntries(formData.entries())
        console.log(newTree);
        newTree.startDate = startDate
        newTree.setStartDate = startDate
        newTree.category = category
        newTree.careLevel = careLevel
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
                {/* <label className="label">Category</label>
                <input type="text" name='category' className="input w-full" placeholder="Category" /> */}
                <label className="label">Category</label>
                <select onChange={(e)=>setCategory(e.target.value)} value={category} className="input input-bordered  w-full" selected={setCategory} name="Category" id="Category">
                <option value=""></option>
                <option value="himsagar tree">himsagar tree</option>
                <option value="langra tree">langra tree</option>
                <option value="fazli tree">fazli tree</option>
                <option value="marapali tree">marapali tree</option>
                <option value="gopalbhog tree">gopalbhog tree</option>
                <option value="lakshmanbhog tree">lakshmanbhog tree</option>
                <option value="ashwina tree">ashwina tree</option>
                <option value="banganapali tree">banganapali tree</option>
              </select>
                        {/* <details className="dropdown">
                <summary className="btn w-full">Mango Tree:{sort}</summary>
                    <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                    <li><a onClick={()=>handleSort('himsagar tree')}></a></li>
                        <li><a onClick={()=>handleSort('langra tree')}></a></li>
                    <li><a onClick={()=>handleSort('fazli tree')}></a></li>
                        <li><a onClick={()=>handleSort('marapali tree')}></a></li>
                    <li><a onClick={()=>handleSort('gopalbhog tree')}></a></li>
                        <li><a onClick={()=>handleSort('lakshmanbhog tree')}></a></li>
                    <li><a onClick={()=>handleSort('ashwina tree')}></a></li>
                        <li><a onClick={()=>handleSort('banganapali tree')}>banganapali tree</a></li>
                    </ul>
                </details> */}
                </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                <label className="label">Description</label>
                <input type="text" name='description' className="input w-full" placeholder="Description" />
                </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                <label className="label">Care Level</label>
                <select onChange={(e)=>setCareLevel(e.target.value)} value={careLevel} className="input input-bordered w-full" selected={setCareLevel} name="careLevel" id="careLevel">
                    <option value=""></option>
                <option value="easy">easy</option>
                <option value="moderate">moderate</option>
                <option value="difficult">difficult</option>
              </select>
                {/* <details className="dropdown">
                <summary className="btn w-full">Mango Tree:{sorts}</summary>
                    <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                    <li><a onClick={()=>handleSortTree('easy')}></a></li>
                    <li><a onClick={()=>handleSortTree('moderate')}></a></li>
                    <li><a onClick={()=>handleSortTree('difficult')}></a></li>
                    </ul>
                </details>             */}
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
                <label className="label">Next Watering Date</label>
                <DatePicker className='w-full fieldset bg-base-200 border-base-300 rounded-box  border p-2' selected={startDate} onChange={(date) => setStartDate(date)} >
                </DatePicker>
                </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                <label className="label">Last Watered Date</label>
                {/* <input type="text" name='last' className="input w-full" placeholder="Last Watered Date" /> */}
                <DatePicker className='w-full fieldset bg-base-200 border-base-300 rounded-box  border p-2' selected={startDateTime} onChange={(date) => setStartDateTime(date)}>
                </DatePicker>
                </fieldset>
                
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                <label className="label">User Emai</label>
                <input type="email" name='email' defaultValue={user?.email} className="input w-full" placeholder="User Emai" required/>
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