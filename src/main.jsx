import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Greetings from './Greetings'
import Event from './Event.jsx'
import Alert from './Alert.jsx'
import Count from './Count.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Count init={0} />
    <Alert />
    {/* <Greetings userName="John" />
    <Event type="" /> */}
  </StrictMode>, 
)
