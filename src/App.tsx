import SideMenu from './sidemenu.tsx'
import Header from './header.tsx'
import { useState } from 'react'
import './App.css'
import Dashboard from './dashboard.tsx'

function App() {
  const [showSideMenu, setShowSideMenu] = useState(false);
  const handleViewSideMenu = () => {
    setShowSideMenu(!showSideMenu);
  };
    
  return (
    <>
      <div>
      <SideMenu isOpen={showSideMenu} />
      <Header onClick={handleViewSideMenu} isIconMenu={showSideMenu} />
      <Dashboard />
        
      </div>
    </>
  )
}

export default App
