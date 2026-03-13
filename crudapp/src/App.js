import React, { useState } from 'react';


function CrudApp() {
  const [name, setName] = useState("");
  const [list, setList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  
  const handleSubmit = () => {
    if (!name) return;
    
    if(editIndex !== null){
      const updated = [...list];
      updated[editIndex] = name;
      setList(updated);
      setEditIndex(null);
    }
    else {
      setList([...list,name]);
    }
    
    setName("");
  }
  
  const handleEdit = (index) => {
    setName(list[index]);
    setEditIndex(index);
  }
  
  const handleDelete = (index) => {
    const updated = list.filter((_, i) => i !== index);
    setList(updated);
  }
  
  return(
    <div>
      <h2>CRUD Form</h2>
      
      <input
      type="text"
      value={name}
      placeholder="Enter name"
      onChange={(e) => setName(e.target.value)}
      />
      
      <button onClick={handleSubmit}>
        {editIndex !== null ? "Update" : "Add"}
        </button>
        
        <table border="1">
          <thead>
            <tr>
              <th>Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          
          <tbody>
            {list.map((item,index) => (
              <tr key={index}>
                <td>{item}</td>
                <td>
                  <button onClick={() => handleEdit(index)}>Edit</button>
                  <button onClick={() => handleDelete(index)}>Delete</button>
                  
                </td>
                </tr>
            ))}
          </tbody>
        </table>
    </div>
    );
}

export default CrudApp;
