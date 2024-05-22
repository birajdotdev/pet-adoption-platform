import { Suspense, lazy, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import Layout from "@/layout/Layout";
import AdminLayout from "@/layout/AdminLayout";
import Loader from "@/components/Loader/Loader";
import ViewEnquiry from "@/pages/PetsEnquiry/ViewEnquiry";
import ViewBook from "@/pages/VisitBook/ViewBook";
import ViewMessage from "@/pages/Messages/ViewMessage";
import ViewDonatedPet from "@/pages/DonatedPet/ViewDonatedPet";
import ViewPets from "@/pages/Pets/pages/ViewPets";

const DonatedPet = lazy(() => import("@/pages/DonatedPet/DonatedPet"));
const DonatePetForm = lazy(() => import("@/pages/DonatePetForm/DonatePetForm"));
const PetAdoptionForm = lazy(
  () => import("@/pages/PetEnquiryForm/PetEnquiryForm")
);
const VisitForm = lazy(() => import("@/pages/VisitForm/VisitForm"));
const PetsEnquiry = lazy(() => import("@/pages/PetsEnquiry/PetsEnquiry"));
const VisitBook = lazy(() => import("@/pages/VisitBook/VisitBook"));
const Dashboard = lazy(() => import("@/pages/Dashboard/Dashboard"));
const Login = lazy(() => import("@/pages/Login/Login"));
const Signup = lazy(() => import("@/pages/Signup/Signup"));
const AboutUs = lazy(() => import("@/pages/AboutUs/AboutUs"));
const AdoptionProcess = lazy(
  () => import("@/pages/AdoptionProcess/AdoptionProcess")
);
const Contact = lazy(() => import("@/pages/Contact/Contact"));
const FindPet = lazy(() => import("@/pages/FindPet/FindPet"));
const Home = lazy(() => import("@/pages/Home/Home"));
const PetDetails = lazy(() => import("@/pages/PetDetails/PetDetails"));
const Pets = lazy(() => import("@/pages/Pets/Pets"));
const AddPets = lazy(() => import("@/pages/Pets/pages/AddPets"));
const EditPets = lazy(() => import("@/pages/Pets/pages/EditPets"));
const EditUsers = lazy(() => import("@/pages/Users/pages/EditUsers"));
const Users = lazy(() => import("@/pages/Users/Users"));
const AdminRoutes = lazy(() => import("./AdminRoutes"));
const Subscribers = lazy(() => import("@/pages/Subscribers/subscribers"));
const Messages = lazy(() => import("@/pages/Messages/Messages"));

const CustomRoutes = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Routes>
      {/* Public Paths */}
      <Route path="/" element={<Layout />}>
        {[
          { path: "", element: <Home /> },
          { path: "find-a-pet", element: <FindPet /> },
          { path: "adoption-process", element: <AdoptionProcess /> },
          { path: "about-us", element: <AboutUs /> },
          { path: "contact", element: <Contact /> },
          { path: "pet-details/:id", element: <PetDetails /> },
          {
            element: <ProtectedRoute />,
            children: [
              { path: "profile", element: <h1>Profile</h1> },
              { path: "visit-form", element: <VisitForm /> },
              { path: "enquiry-form/:id", element: <PetAdoptionForm /> },
              { path: "donate-pet-form", element: <DonatePetForm /> },
            ],
          },
        ].map((route, index) => (
          <Route
            key={index}
            path={route.path}
            element={<Suspense fallback={<Loader />}>{route.element}</Suspense>}
          >
            {route.children &&
              route.children.map((childRoute, childIndex) => (
                <Route
                  key={`${index}-${childIndex}`}
                  path={childRoute.path}
                  element={
                    <Suspense fallback={<Loader />}>
                      {childRoute.element}
                    </Suspense>
                  }
                />
              ))}
          </Route>
        ))}
      </Route>
      {/* Admin Paths */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AdminRoutes />}>
          <Route path="/admin/" element={<AdminLayout />}>
            {[
              { path: "", element: <Dashboard /> },
              {
                path: "pets/",
                element: <Pets />,
                children: [
                  { path: "add", element: <AddPets /> },
                  { path: "edit/:id", element: <EditPets /> },
                  { path: "view/:id", element: <ViewPets /> },
                ],
              },
              {
                path: "users/",
                element: <Users />,
                children: [
                  { path: "edit/:id", element: <EditUsers /> },
                  { path: "view/:id", element: <h1>View User</h1> },
                ],
              },
              {
                path: "pets-enquiry",
                element: <PetsEnquiry />,
                children: [{ path: "view/:id", element: <ViewEnquiry /> }],
              },
              {
                path: "visit-book",
                element: <VisitBook />,
                children: [{ path: "view/:id", element: <ViewBook /> }],
              },
              { path: "subscribers", element: <Subscribers /> },
              {
                path: "donated-pets",
                element: <DonatedPet />,
                children: [{ path: "view/:id", element: <ViewDonatedPet /> }],
              },
              {
                path: "messages",
                element: <Messages />,
                children: [{ path: "view/:id", element: <ViewMessage /> }],
              },
            ].map((route, index) => (
              <Route
                key={index}
                path={route.path}
                element={
                  <Suspense fallback={<Loader className="!h-full" />}>
                    {route.element}
                  </Suspense>
                }
              >
                {route.children &&
                  route.children.map((childRoute, childIndex) => (
                    <Route
                      key={`${index}-${childIndex}`}
                      path={childRoute.path}
                      element={
                        <Suspense fallback={<Loader />}>
                          {childRoute.element}
                        </Suspense>
                      }
                    />
                  ))}
              </Route>
            ))}
          </Route>
        </Route>
      </Route>
      {/* Other Routes */}
      {[
        { path: "/login", element: <Login /> },
        { path: "/signup", element: <Signup /> },
        { path: "/*", element: <h1>404 Not Found</h1> },
      ].map((route, index) => (
        <Route
          key={index}
          path={route.path}
          element={<Suspense fallback={<Loader />}>{route.element}</Suspense>}
        />
      ))}
    </Routes>
  );
};

export default CustomRoutes;
