import React,{useState} from 'react';
function ToDoList(){
  const[tasks,setTasks]=useState(["Go to School","Eat breakfast","Having fun"]);
  const[newTask,setNewTask]=useState("");
  function handleInputChange(e){
    setNewTask(e.target.value)

  }
  function AddTask(){
    if(newTask.trim()!==""){
      setTasks([...tasks,newTask])
    setNewTask("");

    }
  }
  function DeleteButton(index){
    const updateTask=tasks.filter((_,i)=> i!==index);
    setTasks(updateTask);

  }
  function ButtonUp(index){
    if(index>0){
    const updateTasks=[...tasks];
    [updateTasks[index],updateTasks[index-1]]=[updateTasks[index-1],updateTasks[index]];
    setTasks(updateTasks)
  }
}
  function ButtonDown(index){
    if(index<tasks.length-1){
       const updateTasks=[...tasks];
    [updateTasks[index],updateTasks[index+1]]=[updateTasks[index+1],updateTasks[index]];
    setTasks(updateTasks)
    }
    
  }
  return(
    <div className='container'>
      <h2>ToDoList</h2>
      <div className='writtenThings'>
        <input type="text" 
                className='InputText'
                placeholder='Add A Task...'
                value={newTask}
                onChange={handleInputChange}/>
                <button className='button-add' onClick={AddTask}>Add</button>
                
      </div>
      <ol>
        {tasks.map((task,index)=>
        <li key={index}>
          <span className='text'>{task}</span>
           <button className='button-delete' onClick={()=>DeleteButton(index)} >Delete</button>
                <button className='button-move'onClick={()=>ButtonUp(index)}>👆</button>
                <button className='button-move'onClick={()=>ButtonDown(index)}>👇</button>
        </li>)}
      </ol>

    </div>
  )

} 
export default ToDoList 