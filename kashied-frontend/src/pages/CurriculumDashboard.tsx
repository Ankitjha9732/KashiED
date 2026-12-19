import { Navigate, useParams } from 'react-router-dom'
import CourseDashboard from '@/components/dashboard/CourseDashboard'
import DashboardLayout from '@/components/dashboard/DashboardLayout'
import { curricula } from '@/data/curricula'
import { dashboardCopy } from '@/data/dashboard'

function CurriculumDashboard() {
  const { id } = useParams()
  const curriculum = curricula.find((item) => item.id === id)

  if (!curriculum) {
    return <Navigate to="/curriculum" replace />
  }

  const basePath = `/curriculum/${curriculum.id}`

  return (
    <DashboardLayout contextLabel={curriculum.name} coursesHref={basePath}>
      <CourseDashboard
        courses={curriculum.courses}
        subtitle={dashboardCopy.curriculumSubtitle(curriculum.name)}
        filters={curriculum.levels}
        filterMode="level"
        filterLabel={dashboardCopy.filterByLevel}
        courseHref={(course) => `${basePath}/${course.id}`}
      />
    </DashboardLayout>
  )
}

export default CurriculumDashboard
