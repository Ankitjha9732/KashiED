import CourseDashboard from '@/components/dashboard/CourseDashboard'
import DashboardLayout from '@/components/dashboard/DashboardLayout'
import { dashboardCopy } from '@/data/dashboard'
import { skillCategories, skillDashboardCourses } from '@/data/skills'

function UpskillDashboard() {
  const basePath = '/upskill/dashboard'

  return (
    <DashboardLayout coursesHref={basePath}>
      <CourseDashboard
        courses={skillDashboardCourses}
        subtitle={dashboardCopy.upskillSubtitle}
        filters={skillCategories}
        filterMode="group"
        filterLabel={dashboardCopy.filterByCategory}
        courseHref={(course) => `${basePath}/${course.id}`}
      />
    </DashboardLayout>
  )
}

export default UpskillDashboard
