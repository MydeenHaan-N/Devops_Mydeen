import { useState,useEffect } from 'react'
import axios from 'axios';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
   const[posts,setPosts]=useState([]);
   useEffect(()=>{
     axios.get("https://json-placeholder.mock.beeceptor.com/posts").then((res)=>setPosts(res.data));
   },[])
  return(
    <>
    <h1>Post System</h1>
    <ul>
    {posts.map((p,index)=>(
        <li key={p.id}>
          <li>{p.id} -- {p.title} -- {p.body}</li>
          <a href={p.link}>{p.link}</a>
          <br></br>
        </li>
    ))};
    </ul>
    </>
  )
}

export default App
