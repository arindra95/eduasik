import './App.css'
import Card from './card.tsx'
import Form from './form.tsx'


function Dashboard() {

    return (
        <>
            <div className='dashboard'>
                <div className="dashboard-wrapper">
                    <div className='dashboard-title'>
                        <h1>Dashboard</h1>
                    </div>
                    <div className="flex dashboard-content">
                            <Card title="John Doe" desc="Lorem ipsum dolor sit amet, consectetur adipiscing elit." class="profile-card" classImg="photo-card" content={[]} />
                            <div className='flex space-card'>
                                <div>
                                    <Card title="Attendance" desc="Present" class="information-card" classImg="icon-untitled" content={[]} />
                                    <Card title="Attendance" desc="Present" class="information-card" classImg="icon-untitled" content={[]} />
                                </div>
                                <div>
                                    <Card title="Attendance" desc="Present" class="information-card" classImg="icon-untitled" content={[]} />
                                    <Card title="Attendance" desc="Present" class="information-card" classImg="icon-untitled" content={[]} />
                                </div>
                            </div>
                            <Card isIcon={false} title="Shortcut" desc="Lorem ipsum dolor sit amet, consectetur adipiscing elit." class="profile-card" classImg="photo-card" content={[]} />
                    </div>
                        <div className="flex form-content">
                        <Form />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Dashboard
