import DashboardCard from '../components/DashboardCard'

function Dashboard() {
  return (
    <div className='container mt-4'>
      <h1>Dashboard</h1>

      <DashboardCard
        title='Typing Speed'
        value='72 WPM'
      />

      <DashboardCard
        title='Authenticity'
        value='91%'
      />
    </div>
  )
}

export default Dashboard