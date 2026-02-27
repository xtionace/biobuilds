import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { HomePage } from "@/pages/HomePage"
import { LearnPage } from "@/pages/LearnPage"
import { ModuleOverviewPage } from "@/pages/ModuleOverviewPage"
import { LessonPage } from "@/pages/LessonPage"

function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export function App() {
  return (
    <BrowserRouter>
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
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
