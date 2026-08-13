import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar       from "./components/Navbar"
import Home         from "./pages/Home"
import RecipeDetail from "./pages/RecipeDetail"

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"           element={<Home />}         />
        <Route path="/recipe/:id" element={<RecipeDetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App