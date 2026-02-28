import { createBrowserRouter, Navigate } from "react-router";
import RegistrationPage  from '@/web/pages/RegistrationPage/registrationPage'
import { RouterProvider } from "react-router/dom";
import Home from '@/web/pages/Home/home'



const ProtectedRoute = ({ children }) => {
  const session = localStorage.getItem('adminSession');
  const SESSION_TIMEOUT = 24 * 60 * 60 * 1000;

  if (session) {
    try {
      const sessionData = JSON.parse(session);
      const currentTime = new Date().getTime();
      
      if (currentTime - sessionData.timestamp < SESSION_TIMEOUT) {
        return children;
      } else {
        localStorage.removeItem('adminSession');
        return <Navigate to="/login" replace />;
      }
    } catch (e) {
      localStorage.removeItem('adminSession');
      return <Navigate to="/login" replace />;
    }
  }
  
  return <Navigate to="/login" replace />;
};

const PublicRoute = ({ children }) => {
  const session = localStorage.getItem('adminSession');
  const SESSION_TIMEOUT = 24 * 60 * 60 * 1000;

  if (session) {
    try {
      const sessionData = JSON.parse(session);
      const currentTime = new Date().getTime();
      
      if (currentTime - sessionData.timestamp < SESSION_TIMEOUT) {
        // Jika sudah login, redirect ke admin
        return <Navigate to="/admin" replace />;
      }
    } catch (e) {
      localStorage.removeItem('adminSession');
    }
  }
  
  return children;
};

  const route = createBrowserRouter([
  {
    path: "/",
    element: <Home />
  },
  {
    path: "/registration",
    element: <RegistrationPage />
  },
  {
    path: "/login",
    lazy: async () => {
      const { default: LoginPage } = await import("../pages/LoginPage/loginPage");
      return { 
        element: (
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        ) 
      }
    }
  },
    {
    path: "/admin",
    lazy: async () => {
      const { default: AdminPage } = await import("../pages/DasboardAdmin/Admin/adminPage");
      return { 
        element: (
          <ProtectedRoute>
            <AdminPage />
          </ProtectedRoute>
        ) 
      };
    },
  },
]);

  export const RoutePages = () => {
    return <RouterProvider router={route} />
}
