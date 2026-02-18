import Pokemon1 from "./components/Pokemon1.jsx"
import { Outlet } from "react-router-dom"
import TodoAppPage from "./pages/TodoAppPage.jsx";
import useStore from "./stores/useStore.js"
 

function App() {
   console.log(import.meta.env.VITE_APPWRITE_PROJECT_ID)
  return(
    <>
   {/*<Pokemon1 />*/}
  <section>
    <h1>App</h1>
  </section>

  <main>
    <Outlet/>
  </main>
  <TodoApp/>
  
  
  
  </>
  )
}



export default App;