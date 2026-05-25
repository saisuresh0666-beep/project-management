
import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
const ProjectAdd = () => {

  const [name, setName] = useState('')
  const [project, setProject] = useState('')
  const [description, setDescription] = useState('')
  const [projects, setProjects] = useState([])
  const [search,setSearch] = useState("")
  const  [edit,setEdit] = useState(null)
const today = new Date().toLocaleDateString()
  const addproject = () => {
 
if(edit){
  const editedProject = projects.map((item)=>
  item.id == edit
    ? {
              ...item,
              name: name,
              project: project,
              description: description
            }
          : item
          )
          setProjects(editedProject)

      alert("updated")

      setEditId(null)
}else
{

    const newProject = {
      id: Date.now(),
      name: name,
      project: project,
      description:description,
      date:today,
    }
    setProjects([...projects, newProject])
    alert("added")
    setName('')
    setProject('')
    setDescription('')
   }
    
  }

  const deleteHandler = (id) =>{
   const updatedProjects = projects.filter(
    (item) => item.id !== id
  )
  setProjects(updatedProjects)
  console.log(updatedProjects)
alert("deleted")
  }
  
const searchData = projects.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  )

  const editHandler = (item) => {
    setName(item.name)
    setDescription(item.description)
    setProject(item.project)

    setEdit(item.id)
  }







  return (
    <div>

      <h1>Add</h1>

      <input
        type='text'
        placeholder='type your name'
        value={name}
        required
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type='text'
        placeholder='type your project name'
        value={project}
        required
        onChange={(e) => setProject(e.target.value)}
        
      />
      <input
        type='text'
        placeholder='type your project description'
        value={description}
        required
        onChange={(e) => setDescription(e.target.value)}
        
      />

      <button onClick={addproject}>
      Add project
      </button>

  <br /><br />

  <div>
  <input
        type='text'
        placeholder='search here'
        value={search}
        required
        onChange={(e) => setSearch(e.target.value)}
      />
 
</div>
     
      {
        searchData.map((item) => (
          <div key={item.id}
      className="modal show"
      style={{ display: 'block', position: 'initial' }}
    >
      <Modal.Dialog>
        <Modal.Header>
          <Modal.Title>project name: {item.name}</Modal.Title>
      
        </Modal.Header>
<Modal.Title>project date: {item.date}</Modal.Title>
        <Modal.Body>
          <p>Description: {item.description}</p>
        </Modal.Body>

        <Modal.Footer>
        
          <Button onClick={()=>editHandler(item)}   variant="secondary">edit</Button>
          <Button onClick={()=>deleteHandler(item.id)} variant="primary">delete</Button>
        </Modal.Footer>
      </Modal.Dialog>
    </div>
        ))
      }

    </div>
  )
}

export default ProjectAdd