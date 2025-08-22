import React from 'react'
import Home from './Home/Home';
import PastConversations from './PastConversations/PastConversations';
import { createBrowserRouter, RouterProvider } from "react-router-dom";


const router = createBrowserRouter([
  {
    path: "/" ,
    element: <Home />,
  },
  {
    path: "/history",
    element: <PastConversations />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;


// const App = () => {
//   return (
//     <div className=" overflow-hidden">
//       <NavbarTop />
//       <div className="flex">
//         <Navbar />
//         <Home />
//       </div>
//     </div>
//   );
// }

// export default App;