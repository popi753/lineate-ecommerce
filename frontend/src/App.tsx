import { useEffect } from "react";
import { Routes, Route } from "react-router";
import { Auth, ListingPage, ProductPage, Missing } from "@/routes";
import { Layout } from "@/components";
import { useUser } from "@/context";
import { onCheckProfile } from "./model/auth";

function App() {
   const { user, login } = useUser();
  const loggedIn = Boolean(user);

  useEffect(() => {
    if (!loggedIn) {
      const token = window.localStorage.getItem("token");
      if (token) {
        onCheckProfile(token).then((response) => {
          if (response) {
            login(response, token);
          } else {
            window.localStorage.removeItem("token");
          }
        });
      }
    }
  }, [loggedIn, login]);

  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<ListingPage />} />
          <Route path="/products/:id" element={<ProductPage />} />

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
