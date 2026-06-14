import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Departments } from './pages/Departments';
import { Doctors } from './pages/Doctors';
import { Booking } from './pages/Booking';
import { PatientPortal } from './pages/PatientPortal';
import { Blog } from './pages/Blog';
import { BlogPostView } from './pages/BlogPostView';
import { AdminLogin } from './pages/AdminLogin';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="departments" element={<Departments />} />
            <Route path="doctors" element={<Doctors />} />
            <Route path="book" element={<Booking />} />
            <Route path="portal" element={<PatientPortal />} />
            <Route path="admin" element={<AdminLogin />} />
            <Route path="blog" element={<Blog />} />
            <Route path="blog/:id" element={<BlogPostView />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
