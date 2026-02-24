import { useEffect, useState } from 'react'
import axios from 'axios'
import './index.css'
function App() {
  const [Userdata, setUserdata] = useState([]);
  const [index,setindex] = useState(0);
  const getData=async()=>{
    let response=await axios.get(`https://picsum.photos/v2/list?page=${index}2&limit=10`)
    setUserdata(response.data)   
  }
  console.log("check")
  useEffect(function (){
    getData()
    console.log("prince")
  },[index])
  let printUserData = 'No User Available'
  
  if(Userdata.length>0){
    console.log("div is working")
    printUserData = Userdata.map(function(elem,idx){
      return <div key={idx}>
       <a href={elem.url}>
         <div className='h-40 w-44 overflow-hidden rounded'>
          <img className='h-full object-cover' src={elem.download_url}/>
        </div>
       </a>
      </div>
    })
  }
  console.log("my name is prince")
  return (
    <div className='h-screen overflow-auto p-4 bg-black'>
      <h1 className='bg-red-600 text-6xl'>{index}</h1>
    <button className='bg-green-600 active:scale-95 mb-3 px-5 py-2 rounded' onClick={getData}>Get data</button>
    <div className='flex flex-wrap gap-4'>
      {console.log(printUserData)}
      {printUserData}
    </div>
    <div className='flex justify-center gap-4 '>
      <button onClick={()=>{
        setindex(index-1)
      }} className='bg-green-600 rounded px-5 py-2'>Prev</button>
      <button onClick={()=>{
        setindex(index+1)
      }} className='bg-green-600 rounded px-5 py-2'>Next</button>
    </div>
    </div>
  )
}

export default App
