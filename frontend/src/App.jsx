import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Listings from "./pages/Listing.jsx";
function App() {
  let router = createBrowserRouter([
    { path: "/listings", element: <Listings /> },
  ]);
  return <RouterProvider router={router} />;
}

export default App;
