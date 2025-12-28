import { RouterProvider } from 'react-router-dom'
import { router } from "./routes/index"


export const App = () => {


  return (
    <main>
        <RouterProvider router={router} />
    </main>
  )
}


