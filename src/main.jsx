import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import TaskApp from './App.jsx'
import './styles.css';
createRoot(document.getElementById("root")).render(<TaskApp />);

