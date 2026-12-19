import { Navigate, useParams } from 'react-router-dom'
import CourseView from '@/components/dashboard/CourseView'
import DashboardLayout from '@/components/dashboard/DashboardLayout'
import { curricula } from '@/data/curricula'

function CurriculumCourseView() {
  const { id, courseId } = useParams()
  const curriculum = curricula.find((item) => item.id === id)

  if (!curriculum) {
    return <Navigate to="/curriculum" replace />
  }

  const basePath = `/curriculum/${curriculum.id}`
  const course = curriculum.courses.find((item) => item.id === courseId)

  if (!course) {
    return <Navigate to={basePath} replace />
  }

  return (
    <DashboardLayout contextLabel={curriculum.name} coursesHref={basePath}>
      <CourseView
        key={course.id}
        course={course}
        courses={curriculum.courses}
        rootLabel={curriculum.name}
        rootHref="/curriculum"
        gridHref={basePath}
        curriculumLabel={curriculum.name}
      />
    </DashboardLayout>
  )
}

export default CurriculumCourseView
