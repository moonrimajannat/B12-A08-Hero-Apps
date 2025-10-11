import React from 'react'
import Navbar from '../../components/header/Navbar';
import { Outlet } from 'react-router';
import Footer from '../../components/header/Footer/Footer'; 
 const Root = () => {
  return (
    <div className='max-w-6xl mx-auto'>
        <Navbar></Navbar>
        <main>
          <Outlet></Outlet>
        </main>
        <Footer></Footer>
    </div>
  );
};
export default Root;
