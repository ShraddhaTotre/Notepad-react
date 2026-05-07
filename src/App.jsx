import { useState } from "react";


const App = () => {

  const [title, setTitle]=useState('')
  const [details,setDetails]=useState('')

  const [task, setTask] = useState([])

   const submitHandler =(e)=>{
    e.preventDefault()
    const copyTask=[...task];
    copyTask.push({title,details})
    
    setTask(copyTask)
    
    
    setTitle('')
    setDetails('')
    
   }
   const deleteNote = (idx) =>{
    const copyTask=[...task];
    copyTask.splice(idx,1)
    setTask(copyTask)
   }

  

  return (
    <div className='h-screen lg:flex bg-black text-white p-14'>
      
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className='flex lg:w-1/2 items-start flex-col gap-4 p-10'>
        <h1 className='text-3xl font-bold'>Add Notes</h1>

        <input 
          type='text'
          placeholder='Enter Notes Details'
          className='px-5 py-2 w-full font-medium border-2 outline-none rounded '
          value={title}
          onChange={(e)=>{
            setTitle(e.target.value);
            
          }}
        />

        <textarea 
          type='text'
          placeholder='Write Details'
          className='px-5 h-32 py-2 w-full flex font-medium items-start flex-row border-2 outline-none rounded '
          value={details}
          onChange={(e)=>{
            setDetails(e.target.value);
          }

          }
        />
        <button className='bg-white w-full font-medium text-black px-5 py-2 outline-none active:scale-95 rounded'>Add Notes</button>

      </form>
      <div className='lg:w-1/2 lg:border-l-2 p-10'>
      <h1 className='text-3xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-5 overflow-auto h-full'>
          {task.map(function(elem, idx){
  return (
    <div 
      key={idx} 
      className='h-52 p-4 w-40 flex flex-col justify-between relative items-start rounded-xl bg-white py-8 px-4 text-black '
    >
      <div>
        <h3 className="leading-tight text-xl font-bold">
          {elem.title}
        </h3>

        <p className="leading-tight mt-2 font-xs text-gray-600">
          {elem.details}
        </p>
      </div>

      <button onClick={() => {
        deleteNote(idx)
       } }
       className="bg-red-500 w-full cursor-pointer axtive:scale-95 text-white fond-bold text-xs py-1 rounded">
        Delete
      </button>
    </div>
  )
})}
          
        </div>
      </div>
    </div>
  )
}

export default App
