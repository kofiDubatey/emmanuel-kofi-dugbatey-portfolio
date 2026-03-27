/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import Certificates from './components/Certificates';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';
import AdminDashboard from './components/AdminDashboard';

export default function App() {
  const [showAdmin, setShowAdmin] = useState(false);

  if (showAdmin) {
    return (
      <ErrorBoundary>
        <AdminDashboard onBack={() => setShowAdmin(false)} />
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <div className="bg-primary min-h-screen">
        <Navbar onAdminClick={() => setShowAdmin(true)} />
        <main>
          <Hero />
          <About />
          <Gallery />
          <Certificates />
          <Skills />
          <Projects />
          <Experience />
          <Process />
          <Contact />
        </main>
        <Footer />
      </div>
    </ErrorBoundary>
  );
}
