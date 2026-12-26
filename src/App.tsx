import { lazy, Suspense } from "react"
import { BrowserRouter, Routes, Route, Navigate, Outlet, useLocation } from "react-router-dom"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { ScrollToTop } from "@/components/ScrollToTop"
import { routerBasename } from "@/lib/base-url"
import { ScrollToTopButton } from "@/components/ui/scroll-to-top"
import { HomePage } from "@/pages/HomePage"

const ProjectsPage = lazy(() =>
  import("@/pages/ProjectsPage").then((m) => ({ default: m.ProjectsPage })),
)
const CourseSelectionPage = lazy(() =>
  import("@/pages/CourseSelectionPage").then((m) => ({
    default: m.CourseSelectionPage,
  })),
)
const CoursePage = lazy(() =>
  import("@/pages/CoursePage").then((m) => ({ default: m.CoursePage })),
)
const ModuleOverviewPage = lazy(() =>
  import("@/pages/ModuleOverviewPage").then((m) => ({
    default: m.ModuleOverviewPage,
  })),
)
const LessonPage = lazy(() =>
  import("@/pages/LessonPage").then((m) => ({ default: m.LessonPage })),
)
const NotFoundPage = lazy(() =>
  import("@/pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage })),
)

function LoadingSkeleton() {
  return (
    <div className="animate-pulse motion-reduce:animate-none" role="status">
      <span className="sr-only">Loading page...</span>
      {/* Hero skeleton */}
      <div className="h-64 bg-muted" />
      {/* Content skeleton */}
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-8">
        <div className="h-8 w-48 rounded bg-muted" />
        <div className="mt-4 h-4 w-96 max-w-full rounded bg-muted" />
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-48 rounded-xl bg-muted" />
          ))}
        </div>
      </div>
    </div>
  )
}

function Layout() {
  const location = useLocation()

  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Suspense fallback={<LoadingSkeleton />}>
          <div key={location.pathname} className="animate-fade-in motion-reduce:animate-none">
            <Outlet />
          </div>
        </Suspense>
      </main>
      <Footer />
      <ScrollToTopButton />
    </>
  )
}

export function App() {
  return (
    <BrowserRouter basename={routerBasename}>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/learn" element={<CourseSelectionPage />} />
          <Route path="/learn/:courseSlug" element={<CoursePage />} />
          <Route
            path="/learn/:courseSlug/module/:moduleId"
            element={<ModuleOverviewPage />}
          />
          <Route
            path="/learn/:courseSlug/module/:moduleId/lesson/:lessonId"
            element={<LessonPage />}
          />

          {/* Legacy redirects for old URLs */}
          <Route
            path="/learn/module/:moduleId"
            element={<Navigate to="/learn" replace />}
          />
          <Route
            path="/learn/module/:moduleId/lesson/:lessonId"
            element={<Navigate to="/learn" replace />}
          />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
