import { useState } from 'react';
import './TodoList.css';

const TodoList = () => {
  const[todos, setTodos] = useState([]);
  const[headingInput, setHeadingInput] = useState('');
  const[listInputs, setListInputs] = useState({});

  //Add Heading
  const handleAddTodo = () => {
    if (headingInput.trim() !== ''){
      setTodos ([...todos, { heading: headingInput, lists: [] }]);
      setHeadingInput('');
    }
  };

  //Delete Heading
  const handleDeleteTodo = (index) => {
    const newTodos = [...todos];
    newTodos.splice(index, 1)
    setTodos(newTodos);
  }

  const handleListInputChange = (index, value) => {
    setListInputs ({...listInputs, [index]: value});
  };

  const handleAddList = (index) => {
    if (listInputs[index] && listInputs[index].trim() !==""){
      const newTodos = [...todos];
      newTodos[index].lists.push(listInputs[index]);
      setTodos(newTodos);
      setListInputs({...listInputs, [index]:''});
    }
  };
  

  return (
    <div className="todo-container">
      <h1>My Todo List</h1>
      <div className="input-container">
      <input
      type="text"
      className="heading-input"
      placeholder="Enter heading"
      value={headingInput}
      onChange={(e) => setHeadingInput(e.target.value)} 
    />
    <button className="add-list-button" onClick={handleAddTodo}>Add Heading</button>
      </div>

      <div className="todo_main">
        {todos.map((todo, index) => (
          <div key={index} className="todo-card">
            <h3>{todo.heading}</h3>
            <button
              className="delete-button-heading"
              onClick={() => handleDeleteTodo(index)}
            >
              Delete Heading
            </button>

            <ul>
              {todo.lists.map((list, listIndex) => (
                <li key={listIndex}>
                  <p>{list}</p>
                </li>
              ))}
            </ul>

            <div className="add_list">
              <input
                type="text"
                placeholder="Add List"
                value={listInputs[index] || ""}
                onChange={(e) => handleListInputChange(index, e.target.value)}
              />
              <button onClick={() => handleAddList(index)}>Add List</button>
            </div>
          </div>

              

        ))}
      </div>
    </div>
  );
};

export default TodoList;