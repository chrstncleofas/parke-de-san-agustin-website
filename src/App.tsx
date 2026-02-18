import React from 'react';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTopButton from './components/ScrollToTopButton';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import SiteMap from './pages/SiteMap';
import Contact from './pages/Contact';

const Layout: React.FC = () => {
  return (
    <>
      <div className="min-h-screen bg-park-cream">
        <Navbar />
        <Outlet />
        <Footer />
        <ScrollToTopButton />
      </div>
    </>
  );
};

const router = createBrowserRouter(
  [
    {
      element: <Layout />,
      children: [
        { path: '/', element: <Home /> },
        { path: '/about', element: <About /> },
        { path: '/services', element: <Services /> },
        { path: '/site-map', element: <SiteMap /> },
        { path: '/contact', element: <Contact /> },
      ],
    },
  ],
  {
    future: {
      v7_relativeSplatPath: true,
    },
  }
);

const App: React.FC = () => {
  return <RouterProvider router={router} future={{ v7_startTransition: true }} />;
};

export default App;
