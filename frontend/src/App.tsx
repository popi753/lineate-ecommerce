import { Route, Routes } from "react-router"
import { Auth, Missing } from "@/routes"
import { Layout } from "@/components"
import { useUser } from "@/context";

function App() {

  const { user } = useUser();
  const loggedIn = Boolean(user);

  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>

          {!loggedIn && (
            <Route path="/auth" element={<Auth />} />
          )}

        </Route>
        <Route path="*" element={<Missing />} />
      </Routes>
    </>
  )
}

export default App
