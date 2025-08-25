import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { FaPen } from 'react-icons/fa'
import { MdDelete, MdAddBox } from 'react-icons/md'
import { ImCheckboxUnchecked, ImCheckboxChecked } from 'react-icons/im'
import { RxUpdate } from 'react-icons/rx'
import {
  addTodo,
  deleteTodo,
  updateTodo,
  toggleTodo,
  clearTodos,
} from './app/features/todosSlice'

function App() {
  const { todos } = useSelector((state) => state.todos)
  const dispatch = useDispatch()

  const [input, setInput] = useState('')
  const [editId, setEditId] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!input.trim()) return

    if (editId) {
      dispatch(updateTodo({ id: editId, title: input }))
      setEditId(null)
    } else {
      dispatch(addTodo(input))
    }
    setInput('')
  }

  return (
    <div className="max-w-md mx-auto mt-10 text-center">
      <h1 className="text-3xl font-bold mb-6 text-[lime]">Todo App 🦦</h1>

      <form
        onSubmit={handleSubmit}
        className="flex items-center justify-center gap-2"
      >
        <input
          type="text"
          placeholder="Crete todo.."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="border-2 border-[lime] bg-gray-700 text-[lime] rounded-lg px-3 py-2 w-3/4 focus:bg-black  outline-none"
        />
        <button
          type="submit"
          className="bg-gray-700 cursor-pointer text-[lime] text-2xl  p-2 px-5 border-2 border-[lime] active:scale-95 rounded-lg hover:bg-black transition"
        >
          {editId ? <RxUpdate /> : <MdAddBox />}
        </button>
      </form>

      <ul className="list-none p-0 mt-6 space-y-3">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex justify-between items-center p-3 border-2 border-[lime] rounded-lg shadow-sm"
          >
            <button
              onClick={() => dispatch(toggleTodo(todo.id))}
              className="mr-2  text-[lime] cursor-pointer bg-gray-700 hover:bg-black p-2 rounded-lg border-2 border-[lime] active:scale-95"
            >
              {todo.completed ? <ImCheckboxChecked /> : <ImCheckboxUnchecked />}
            </button>

            {todo.completed ? (
              <del className="line-through flex-1 text-left text-gray-400">
                {todo.title}
              </del>
            ) : (
              <span className="flex-1 text-left">{todo.title}</span>
            )}

            <div className="flex gap-2">
              <button
                onClick={() => {
                  setEditId(todo.id)
                  setInput(todo.title)
                }}
                className="p-2 px-[10px] border-2 border-[lime] active:scale-95 text-xs  text-[lime] cursor-pointer bg-gray-700 rounded-lg hover:bg-black transition"
              >
                <FaPen />
              </button>
              <button
                onClick={() => dispatch(deleteTodo(todo.id))}
                className="p-2 border-2 border-[lime] active:scale-95 cursor-pointer bg-gray-700 text-[lime] rounded-lg hover:bg-black transition"
              >
                <MdDelete />
              </button>
            </div>
          </li>
        ))}
      </ul>

      {todos.length > 0 && (
        <button
          onClick={() => dispatch(clearTodos())}
          className="mt-6 border-2 border-[lime] active:scale-95 cursor-pointer bg-gray-700 text-[lime] px-4 py-2 rounded-lg hover:bg-black transition"
        >
          Clear All
        </button>
      )}
    </div>
  )
}

export default App
