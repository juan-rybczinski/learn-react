import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import AppCourse from "./AppCourse.jsx";

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <AppCourse/>
    </StrictMode>,
)
