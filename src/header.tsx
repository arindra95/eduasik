import './App.css'


function Header(props: { onClick: any; isIconMenu: boolean }) {
      const menuButtonClass = props.isIconMenu ? "menu-button left" : "menu-button right";

    return (
        <>
            <div className='header'>
                <div className='flex  header-menu'>
                    <div className={menuButtonClass}>
                        <button  onClick={props.onClick}>☰</button>
                    </div>
                    <div className='consume'></div>
                    <div  className='icon-untitled'><img src="" alt="" /></div>
                    <div  className='icon-untitled'><img src="" alt="" /></div>
                    <div  className='photo-untitled'><img src="" alt="" /></div>
                    <div>John Doe</div>
                </div>
            </div>
        </>
    )
}

export default Header
