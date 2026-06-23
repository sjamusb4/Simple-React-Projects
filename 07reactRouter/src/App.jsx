import {
  BrowserRouter,
  createBrowserRouter,
  Route,
  RouterProvider,
  Routes,
} from "react-router";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Github from "./components/Github";
import Layout from "./Layout";
import axios from "axios";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "about",
          element: <About />,
        },
        {
          path: "contact",
          element: <Contact />,
        },
        {
          path: "github/:username",
          loader: async ({ params }) => {
            let result = await axios.get(
              `https://api.github.com/users/${params.username}`,
            );
            return result.data;
          },
          element: <Github />,
        },
      ],
    },
  ]);
  return (
    <div>
      {/* <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </BrowserRouter> */}
      {/* New way */}
      <RouterProvider router={router} />,
    </div>
  );
}

export default App;
