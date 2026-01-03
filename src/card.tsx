import './App.css'
import { useState } from 'react'

function Card(props: { title?: string; isIcon?: boolean; desc?: string; class: string; classImg: string; content: any[] }) {
  const [showIcon] = useState(props.isIcon ?? true);

    return (
        <>
            <div className='card '>
                <div className={"flex " + props.class}>
                    {showIcon && (
                        <div className={props.classImg}>
                            <img src="" alt="" />
                        </div>
                    )}
                    <div className='content-card'>
                        <div>{props.title}</div> 
                        <div className="">{props.desc}</div>
                    </div>                    
                </div>
            </div>
        </>
    )
}
export default Card
