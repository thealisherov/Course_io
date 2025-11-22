import { createBrowserRouter } from "react-router-dom";
import App from "../App";

import Products from "../components/Products";
import Default from "../components/Default";
import Cart from "../components/Cart";
import ProductView from "../components/ProductView";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Default /> },
      { path: "/home", element: <Default /> },
      { path: "/products", element: <Products /> },
      { path: "/cart", element: <Cart /> },
      {path:"/product/:id", element:<ProductView/>}
    ],
  },
]);

export default router;
