import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Greetings from './Greetings'
import Event from './Event.jsx'
import Alert from './Alert.jsx'
import Count from './Count.jsx'
import books from './books.js'
import List from './List.jsx'
import Filter from './Filter.jsx'
import SwitchImage from './SwitchImage.jsx'
import defaultImage from './assets/kankuro.jpg'
import newImage from './assets/lasertag.jpg'
import EventObject from './EventObject.jsx'
import Eventkey from './Eventkey.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App />
    <Count init={0} />
    <Alert />
    <List src={books} />
    <Filter src={books} /> */}
    {/* <SwitchImage  alt="image from an event"
                  defaultSrc={defaultImage}
                  newSrc={newImage}
    /> */}
    <EventObject />
    <Eventkey />
  </StrictMode>, 
)
