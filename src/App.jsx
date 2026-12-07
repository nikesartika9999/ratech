import React from 'react';
import {Routes,Route} from 'react-router-dom';
import Layout from './components/Layout';
import {Home,Platform,Solutions,Segment,BusinessModel,Technology,About,Contact,Register} from './pages/Pages';
function NotFound(){return <div className="not-found"><h1>Page not found</h1><p>The page you're looking for doesn't exist.</p><a href="/">Return home →</a></div>}
export default function App(){return <Layout><Routes><Route path="/" element={<Home/>}/><Route path="/platform" element={<Platform/>}/><Route path="/solutions" element={<Solutions/>}/><Route path="/solutions/:slug" element={<Segment/>}/><Route path="/business-model" element={<BusinessModel/>}/><Route path="/technology" element={<Technology/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="/register" element={<Register/>}/><Route path="*" element={<NotFound/>}/></Routes></Layout>}
