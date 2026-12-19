import { Navigate, useNavigate, useParams } from 'react-router-dom'
import CourseDashboard from '@/components/dashboard/CourseDashboard'
import DashboardLayout from '@/components/dashboard/DashboardLayout'
import { dashboardCopy } from '@/data/dashboard'
import { skillCategories, skillCourses } from '@/data/skills'
import type { Course } from '@/data/courses'

const dashboardCourses: Course[] = skillCourses.map((course) => ({
  id: course.id,
  title: course.title,
  group: course.category,
  level: '',
  description: course.description,
  plannedTopics: course.plannedTopics,
  icon: course.icon,
}))

function UpskillDashboard() {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const basePath = '/upskill/dashboard'
  const selectedCourse = dashboardCourses.find((course) => course.id === courseId)

  if (courseId && !selectedCourse) {
    return <Navigate to={basePath} replace />
  }

  return (
    <DashboardLayout coursesHref={basePath}>
      <CourseDashboard
        courses={dashboardCourses}
        subtitle={dashboardCopy.upskillSubtitle}
        filters={skillCategories}
        filterMode="group"
        filterLabel={dashboardCopy.filterByCategory}
        selectedCourse={selectedCourse}
        onSelectCourse={(course) => navigate(`${basePath}/${course.id}`)}
        onCloseCourse={() => navigate(basePath)}
      />
    </DashboardLayout>
  )
}

export default UpskillDashboard
