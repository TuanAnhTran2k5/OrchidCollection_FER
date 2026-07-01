import { createBrowserRouter } from "react-router-dom";
import { ROUTE } from "../models/routerPath";

import MainLayout from "../layouts/MainLayout";

import HomePage from "../pages/HomePage";
import DetailPage from "../pages/DetailPage";
import ContactPage from "../pages/ContactPage";
import AboutPage from "../pages/AboutPage";
import NaturalPage from "../pages/NaturalPage";
import ProfilePage from "../SCSS/ProfilePage";
import CreateOrchidPage from "../pages/CreateOrchidPage";
import EditOrchidPage from "../pages/EditOrchidPage";
import ProtectedRoute from "../components/ProtectedRoute";

export const router = (theme, toggleTheme) =>
  createBrowserRouter([
    {
      path: ROUTE.HOME,
      element: <MainLayout theme={theme} toggleTheme={toggleTheme} />,
      children: [
        {
          index: true,
          element: <HomePage />,
        },
        {
          path: ROUTE.DETAIL,
          element: <DetailPage />,
        },
        {
          path: ROUTE.NATURAL,
          element: <NaturalPage />,
        },
        {
          path: ROUTE.ABOUT,
          element: <AboutPage />,
        },
        {
          path: ROUTE.CONTACT,
          element: <ContactPage />,
        },
        {
          path: ROUTE.PROFILE,
          element: (
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          ),
        },
        {
          path: ROUTE.CREATE,
          element: (
            <ProtectedRoute>
              <CreateOrchidPage />
            </ProtectedRoute>
          ),
        },
        {
          path: ROUTE.EDIT,
          element: (
            <ProtectedRoute>
              <EditOrchidPage />
            </ProtectedRoute>
          ),
        },
      ],
    },
  ]);