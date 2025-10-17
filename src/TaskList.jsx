/* Import section */
import { useState } from 'react'

/* TaskList function logic */
function TaskList({ tasks, onChangeTask, onDeleteTask }) {
	// Render section
	return (
		<ul>
			{tasks.map(task => (
				<li key={task.id}>
					<Task
						task={task}
						onChange={onChangeTask}
						onDelete={onDeleteTask}
					/>
				</li>
			))}
		</ul>
	)
}

/* Task function logic */
function Task({ task, onChange, onDelete }) {
	// useState logic
	const [isEditing, setIsEditing] = useState(false)
	// Conditions
	let taskContent;
	if (isEditing) {
		taskContent = (
			<>
				<input
					value={task.text}
					onChange={e => onChange({ ...task, text: e.target.value })}
				/>
				<button onClick={() => setIsEditing(false)}>Save</button>
			</>
		);
	} else {
		taskContent = (
			<>
				{task.text}
				<button onClick={(e) => setIsEditing(true)}>Edit</button>
			</>
		);
	}

	// Return section
	return (
		<label>
			<input
				type="checkbox"
				checked={task.done}
				onChange={(e) => onChange({ ...task, done: e.target.checked })}
			/>
			{taskContent}
			<button onClick={() => onDelete(task.id)}>Delete</button>
		</label>

	)
}

/* Export section */
export default TaskList
