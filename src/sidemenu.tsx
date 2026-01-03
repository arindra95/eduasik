import Menu from './menu.tsx'
import logo from './assets/eduasik.png'
import './App.css'


function SideMenu(props: { isOpen: boolean; }) {
  const sideMenuClass = props.isOpen ? "side-menu show" : "side-menu hide";

  return (
    <>
      <div className={sideMenuClass}>
        <div className='logo'><img src={logo}></img></div>
        <Menu />
      </div>
    </>
  )
}

export default SideMenu
