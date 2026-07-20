import './App.css'
import './chartSetup'
import Dashboard from './features/dashboard/DashboardPage'
import Sidebar   from './features/exterior/sidebar'
import { useState } from 'react'
import type {DaterangeType} from './features/exterior/sidebar'

const layoutStyles = {
  display         : "flex",
  // flexDirecton    : "row", 
  backgroundColor : "#0A0F26",
  padding         : "0px",
  margin          : "0px",
  height          : "100vh", 
  width           : "100vw"
}

function App() {
  const [selection, setSelection] = useState<DaterangeType>({
    enabled   : false, 
    isYear    : false, 
    startDate : "", 
    endDate   : "" 
  }); 

  return (
    <div style={layoutStyles}>
      <Sidebar setSelection={setSelection}/> 
      <Dashboard data={selection}/>
    </div>
  )
}


export default App
