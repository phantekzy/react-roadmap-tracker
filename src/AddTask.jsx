/* Import section */
import { useState } from 'react'

/* AddTask function logic */
function AddTask({ onAddTask }) {
	// useState logic
	const [text, setText] = useState('')

	// Return section
	return (
		<>
			<input
				type='text'
				placeholder='Add a task'
				value={text}
				onChange={(e) => setText(e.target.value)}
			/>
			<button
				onClick={() => {
					if (!text.trim()) return;
					onAddTask(text);
					setText('')
				}}>Add</button>

		</>
	)
}

/* Export section */
export default AddTask
