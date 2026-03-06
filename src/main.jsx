import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import AuctionsPage from "./pages/AuctionsPage";
import AuctionDetailsPage from "./pages/AuctionDetailsPage";
import AuctionCreatePage from "./pages/AuctionCreatePage";
import "./index.css";

const router = createBrowserRouter([
  { path: "/", element: <LoginPage /> },
  { path: "/auctions", element: <AuctionsPage /> },
  { path: "/auctions/new", element: <AuctionCreatePage /> },
  { path: "/auctions/:id", element: <AuctionDetailsPage /> },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);