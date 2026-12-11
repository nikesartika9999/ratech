import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import { Home, Platform, Solutions, Segment, BusinessModel, Technology, About, Contact, Register, Workspace } from './pages/Pages';

function NotFound() {
  return <div className="ap-not-found"><h1>Page not found.</h1><p>Let's get you back to the ecosystem.</p><a href="/">Back to home ↗</a></div>;
}
export default function App() {
  return <Layout><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/platform" element={<Platform/>}/>
    <Route path="/solutions" element={<Solutions/>}/>
    <Route path="/solutions/:slug" element={<Segment/>}/>
    <Route path="/business-model" element={<BusinessModel/>}/>
    <Route path="/technology" element={<Technology/>}/>
    <Route path="/about" element={<About/>}/>
    <Route path="/contact" element={<Contact/>}/>
    <Route path="/register" element={<Register/>}/>
    <Route path="/workspace" element={<Workspace/>}/>
    <Route path="/workspace/:tab" element={<Workspace/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Routes></Layout>;
}
