function DashboardCard({ title, value }) {
  return (
    <div className='card p-3 mt-3'>
      <h3>{title}</h3>
      <h1>{value}</h1>
    </div>
  )
}

export default DashboardCard