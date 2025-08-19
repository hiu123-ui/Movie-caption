import { Route } from "react-router-dom";
import HomePage from "../pages/home";
import MovieDetailPage from "../pages/movie-detail";
import HomeTemplate from "../templates/HomeTemplate";
import AuthTemplate from "../templates/AuthTemplate";
import LoginPage from "../pages/login";
import RegisterPage from "../pages/register";
import AuthCheck, { roleUser } from "../HOC/AuthCheck";
import InfoUser from "../pages/infousser";
import AdminTemplete from "../templates/AdminTemplete";
import MovieAdminPage from "../pages/admin/movie";
import AdminHomePage from "../pages/admin/home";

const routers = [
  {
    path: "",
    element: <HomeTemplate />,
    child: [
      {
        path: "",
        element: <HomePage />,
      },
      {
        path: "/detail/:movieId",
        element: (
          <AuthCheck isNeedLogin={true}>
            <MovieDetailPage />
          </AuthCheck>
        ),
      },
      {
        path: "/info",
        element: (
          <AuthCheck isNeedLogin={true}>
            <InfoUser />
          </AuthCheck>
        ),
      },
    ],
  },
  {
    path: "",
    element: <AuthTemplate />,
    child: [
      {
        path: "/login",
        element: (
          <AuthCheck isNeedLogin={false}>
            <LoginPage />
          </AuthCheck>
        ),
      },
      {
        path: "/register",
        element: (
          <AuthCheck isNeedLogin={false}>
            <RegisterPage />
          </AuthCheck>
        ),
      },
    ],
  },
  
  {
    element: <AdminTemplete />,
    path: "admin",
    child: [
      {
        path: "",
        element: (
          <AuthCheck isNeedLogin={true} pagePermission={roleUser.ADMIN}>
            <AdminHomePage />,
          </AuthCheck>
        ),
      },
      {
        path: "movie",
        element: (
          <AuthCheck isNeedLogin={true} pagePermission={roleUser.ADMIN}>
            <MovieAdminPage />,
          </AuthCheck>
        ),
      },
    ],
  },
];

export const renderRoutes = () => {
  return routers.map((template, index) => {
    return (
      <Route key={index} path={template.path} element={template.element}>
        {template.child.map((item, indexChild) => {
          return (
            <Route key={indexChild} path={item.path} element={item.element} />
          );
        })}
      </Route>
    );
  });
};
