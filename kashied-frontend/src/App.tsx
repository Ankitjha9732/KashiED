import { useEffect } from 'react'
import {
  BrowserRouter,
  Outlet,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import Footer from '@/components/layout/Footer'
import FramedPage from '@/components/layout/FramedPage'
import Navbar from '@/components/layout/Navbar'
import ScrollToTop from '@/components/layout/ScrollToTop'
import { navigationCopy } from '@/data/home'
import { pageDescriptions, pageTitles } from '@/data/navigation'
import Contact from '@/pages/Contact'
import CurriculumCourseView from '@/pages/CurriculumCourseView'
import CurriculumDashboard from '@/pages/CurriculumDashboard'
import CurriculumSelect from '@/pages/CurriculumSelect'
import Features from '@/pages/Features'
import Home from '@/pages/Home'
import SchoolEnquiry from '@/pages/SchoolEnquiry'
import Schools from '@/pages/Schools'
import Students from '@/pages/Students'
import UpskillCatalog from '@/pages/UpskillCatalog'
import UpskillCourseView from '@/pages/UpskillCourseView'
import UpskillDashboard from '@/pages/UpskillDashboard'

function DocumentMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const title = pageTitles[pathname]
    if (title) document.title = title
    const description = pageDescriptions[pathname]
    if (!description) return
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (meta) meta.content = description
  }, [pathname])

  return null
}

function MarketingLayout() {
  return (
    <FramedPage>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        {navigationCopy.skipLink}
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </FramedPage>
  )
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <DocumentMeta />
      <Routes>
        <Route element={<MarketingLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/students" element={<Students />} />
          <Route path="/upskill" element={<UpskillCatalog />} />
          <Route path="/curriculum" element={<CurriculumSelect />} />
          <Route path="/schools" element={<Schools />} />
          <Route path="/schools/enquiry" element={<SchoolEnquiry />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
        <Route path="/curriculum/:id" element={<CurriculumDashboard />} />
        <Route path="/curriculum/:id/:courseId" element={<CurriculumCourseView />} />
        <Route path="/upskill/dashboard" element={<UpskillDashboard />} />
        <Route path="/upskill/dashboard/:courseId" element={<UpskillCourseView />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
