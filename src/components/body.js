import React from 'react'
import Slider from './slider'
import { Outlet } from 'react-router-dom'

const Body = () => {
  return (
    <div className='flex' >
        <Slider/>
        <Outlet/>
    </div>
  );
};

export default Body