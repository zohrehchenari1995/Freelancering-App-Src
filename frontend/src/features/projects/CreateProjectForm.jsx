import React, { useState } from 'react'
import TextFielod from "../../ui/TextField.jsx"

function CreateProjectForm({}) {
  const [title,setTitle] = useState("")
  return (
    <form action="">
      <TextFielod label="عنوان پروژه" name="title" value={title} onChange={()=>setTitle(e.target.value)}/>
    </form>
  )
}

export default CreateProjectForm;0
