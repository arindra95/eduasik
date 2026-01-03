import { useState } from 'react'
import './App.css'
import iconDashboard from './assets/img/icon-dashboard.svg'
import iconTeachers from './assets/img/icon-teachers.svg'
import iconStudents from './assets/img/icon-students.svg'
import iconParents from './assets/img/icon-parents.svg'
import iconSubjects from './assets/img/icon-subjects.svg'
import iconExams from './assets/img/icon-exams.svg'
import iconAnnouncements from './assets/img/icon-announcements.svg'




let initialMenu = [
  { class: 'dashborad-menu', name: 'Dashboard',  img: iconDashboard},
  { class: 'teachers-menu', name: 'Teachers', img: iconTeachers },
  { class: 'students-menu', name: 'Students', img: iconStudents },
  { class: 'parents-menu', name: 'Parents', img: iconParents },
  { class: 'subject-menu', name: 'Subjects', img: iconSubjects },
  { class: 'exams-menu', name: 'Exams', img: iconExams },
  { class: 'announcements-menu', name: 'Announcements', img: iconAnnouncements },
];



function Menu() {
    const [menus] = useState(initialMenu);
  
  return (
    <>
    <div className='menu'>
        <ul>
            {menus.map((menu) => (
            <li className={menu.class}>
                <div><img src= {menu.img}></img>{menu.name}{' '}</div>
            </li>
            ))}
        </ul>
    </div>
    </>
  )
}

export default Menu
