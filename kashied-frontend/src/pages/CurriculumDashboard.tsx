import { Navigate, useNavigate, useParams } from 'react-router-dom'
import CourseDashboard from '@/components/dashboard/CourseDashboard'
import DashboardLayout from '@/components/dashboard/DashboardLayout'
import { curricula } from '@/data/curricula'
import { dashboardCopy } from '@/data/dashboard'

function CurriculumDashboard() {
  const { id, courseId } = useParams()
  const navigate = useNavigate()
  const curriculum = curricula.find((item) => item.id === id)

  if (!curriculum) {
    return <Navigate to="/curriculum" replace />
  }

  const basePath = `/curriculum/${curriculum.id}`
  const selectedCourse = curriculum.courses.find((course) => course.id === courseId)

  if (courseId && !selectedCourse) {
    return <Navigate to={basePath} replace />
  }

  return (
    <DashboardLayout contextLabel={curriculum.name} coursesHref={basePath}>
      <CourseDashboard
        courses={curriculum.courses}
        subtitle={dashboardCopy.curriculumSubtitle(curriculum.name)}
        filters={curriculum.levels}
        filterMode="level"
        filterLabel={dashboardCopy.filterByLevel}
        selectedCourse={selectedCourse}
        curriculumLabel={curriculum.name}
        onSelectCourse={(course) => navigate(`${basePath}/${course.id}`)}
        onCloseCourse={() => navigate(basePath)}
      />
    </DashboardLayout>
  )
}

export default CurriculumDashboard
