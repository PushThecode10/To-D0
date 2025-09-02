import React, { useRef, useState } from 'react'
import logo from "./assets/logo.png"
import Todoitems from './component/Todoitems';
const Todo = () => {
   const[data, setData] = useState([]);
   const titleRef = useRef();
   const DescDef = useRef();

   const add= () =>{
    const titleText = titleRef.current.value.trim();
    const descText = DescDef.current.value.trim();
    titleRef.current.focus();
    DescDef.current.focus();

    if(titleText===""|| descText===""){
      return alert("enter title and description");
    }
    const newtodo ={
      id: Date.now(),
      title: titleText,
      description:descText,
    };
    setData((prev)=>[...prev,newtodo]);
    titleRef.current.value="";
    DescDef.current.value="";
   };
   const editdata= (id,newTitle,newDescription)=>{
    setData((prevData) =>
      prevData.map((todo)=>
      todo.id === id?
      {...todo,title:newTitle,description:newDescription} :todo
       )
      );
   };
   const deletedata =(id) =>{
    setData((prevData)=>{
      return prevData.filter((todo) =>todo.id !== id);
    });
   };
  return (
    <div>
    <div className='flex justify-center gap-4 mb-6'>
        <img src={logo} alt='' className='h-11 rounded-xl'/>
        <h1 className='text-5xl font-bold text-center text-white font-mono  '> Todo List</h1>
        </div>
            <div className='bg-white place-self-center min-w-200 max-w-md flex  flex-col p-7 min-h-148 rounded-xl'>
               <div className='flex gap-30 px-4 mb-4'>
  {/* Title */}
                <div className='flex flex-col'>
                <h1 className='text-4xl mb-2 px-4 text-red-900 '>Title:</h1>
                <input  ref={titleRef} className="bg-gray-200 border border-gray-300 rounded-lg px-6 py-2 w-70" type='text' placeholder='Enter title...' />
                </div>

  {/* Description */}
                 <div className='flex flex-col'>
                 <h1 className='text-4xl mb-2 font-m font-mono  text-red-900'>Description:</h1>
                 <input ref={DescDef} className="bg-gray-200 border border-gray-300 rounded-lg px-6 py-2 w-70" type='text' placeholder='Enter description...' />
                 </div>  
            </div>
                <div>
                  <button  onClick={add} className='border-3 w-full bg-yellow-400 rounded-lg text-white text-lg px-9 py-2 cursor-pointer  '>Insert</button>
                 </div>
                <div className='mt-6'>
        {data.map((item, index) => (
          <Todoitems
            key={index}
            id={item.id}
            title={item.title}
            description={item.description}
            editdata={editdata}
            deletedata={deletedata}
            />
        ))} 
            </div>
        </div>
    </div>
  )
}

export default Todo