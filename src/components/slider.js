import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom';

const Slider = () => {
  const ismenuopen=useSelector(store=>store.app.isMenuOpen);
  if(!ismenuopen) return;
  return (
    <div className='p-5 w-48'>
      <ul >
        
        <Link to="/"><li>Home  </li></Link>
        <li>shorts</li>
        <li>videos</li>
        <li>live</li>
      </ul>
      <ul >
        <li className='font-bold'> Subscriptions</li>
        <li>music  </li>
        <li>sports</li>
        <li>gaming</li>
        <li>movies</li>
      </ul>
      <ul >
        <li className='font-bold'> Watch later</li>
        <li>music  </li>
        <li>sports</li>
        <li>gaming</li>
        <li>movies</li>
      </ul>
      


    </div>
  )
}

export default Slider