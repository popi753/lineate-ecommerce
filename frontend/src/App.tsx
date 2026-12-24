import { Route, Routes } from "react-router"
import { Missing } from "@/routes"
import { Layout } from "@/components"

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>

        </Route>
        <Route path="*" element={<Missing />} />
      </Routes>
    </>
  )
}

export default App
