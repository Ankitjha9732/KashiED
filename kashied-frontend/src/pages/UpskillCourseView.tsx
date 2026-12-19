import { Navigate, useParams } from 'react-router-dom'
import CourseView from '@/components/dashboard/CourseView'
import DashboardLayout from '@/components/dashboard/DashboardLayout'
import { skillsPage, skillDashboardCourses } from '@/data/skills'

function UpskillCourseView() {
  const { courseId } = useParams()
  const basePath = '/upskill/dashboard'
  const course = skillDashboardCourses.find((item) => item.id === courseId)

  if (!course) {
    return <Navigate to={basePath} replace />
  }

  return (
    <DashboardLayout coursesHref={basePath}>
      <CourseView
        key={course.id}
        course={course}
        courses={skillDashboardCourses}
        rootLabel={skillsPage.contextValue}
        rootHref="/upskill"
        gridHref={basePath}
      />
    </DashboardLayout>
  )
}

export default UpskillCourseView
