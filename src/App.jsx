/* Import section */
// React contens
import { useReducer } from 'react'
// Components importation
import AddTask from './AddTask'
import TaskList from './TaskList'

/* InitialTasks  */
const initialTasks = [
	{ id: 0, text: 'Set up your React project with Vite or CRA', done: true },
	{ id: 1, text: 'Learn JSX syntax and expressions', done: false },
	{ id: 2, text: 'Understand components and props', done: false },
	{ id: 3, text: 'Learn about state with useState()', done: false },
	{ id: 4, text: 'Handle events like onClick and onChange', done: false },
	{ id: 5, text: 'Render lists using map()', done: false },
	{ id: 6, text: 'Use keys when rendering dynamic lists', done: false },
	{ id: 7, text: 'Learn conditional rendering with && and ?:', done: false },
	{ id: 8, text: 'Understand useEffect and side effects', done: false },
	{ id: 9, text: 'Learn useReducer for complex state logic', done: false },
	{ id: 10, text: 'Understand lifting state up and data flow', done: false },
	{ id: 11, text: 'Practice building small React projects', done: false },
	{ id: 12, text: 'Learn about React Router and navigation', done: false }
];

/* New taks generator nexId */
let nextId = 13;

/* TasksReducer function logic */
function TasksReducer(tasks, action) {
	//Conditions
	switch (action.type) {
		// Add
		case 'added':
			return [...tasks, { id: action.id, text: action.text, done: false }];
		// Change 
		case 'changed':
			return tasks.map(t => t.id === action.task.id ? action.task : t);
		// Delete
		case 'deleted':
			return tasks.filter(t => t.id !== action.id)
		// Default
		default:
			throw Error('Unknown action :' + action.type)
	}
}

/* TaskAdd function logic */
function TaskAdd() {
	// useReducer logic
	const [tasks, dispatch] = useReducer(TasksReducer, initialTasks)

	// Tasks handlers
	// Add task handler
	function handelAddTask(text) {
		dispatch({ type: 'added', id: nextId++, text })
	}
	// Change task handler
	function handelChangeTask(task) {
		dispatch({ type: 'changed', task })
	}
	// Delete task handler
	function handelDeleteTask(taskId) {
		dispatch({ type: 'deleted', id: taskId })
	}

	// Render section
	return (
		<>
			<h1>Learn ReactJS</h1>
			<AddTask
				onAddTask={handelAddTask}
			/>
			<TaskList
				tasks={tasks}
				onChangeTask={handelChangeTask}
				onDeleteTask={handelDeleteTask}
			/>
		</>
	)

}



/* Export section */
export default TaskAdd 
