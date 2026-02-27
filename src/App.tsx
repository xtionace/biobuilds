import { lazy, Suspense } from "react"
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { ScrollToTop } from "@/components/ScrollToTop"
import { HomePage } from "@/pages/HomePage"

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

function Layout() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Suspense
          fallback={
            <div className="flex min-h-[50vh] items-center justify-center" role="status">
              <span className="sr-only">Loading page...</span>
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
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
