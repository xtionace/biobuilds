import { lazy, Suspense } from "react"
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { ScrollToTop } from "@/components/ScrollToTop"
import { HomePage } from "@/pages/HomePage"

const LearnPage = lazy(() =>
  import("@/pages/LearnPage").then((m) => ({ default: m.LearnPage })),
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
      <main>
        <Suspense
          fallback={
            <div className="flex min-h-[50vh] items-center justify-center" />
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
          <Route path="/learn" element={<LearnPage />} />
          <Route
            path="/learn/module/:moduleId"
            element={<ModuleOverviewPage />}
          />
          <Route
            path="/learn/module/:moduleId/lesson/:lessonId"
            element={<LessonPage />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
