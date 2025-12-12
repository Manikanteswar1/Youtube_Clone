import React from 'react'; 
import Button from './Button';
const Buttonlist = () => {
  return (
    <div className='flex pl-6 mt-3'>
      <Button name="All"/>
      <Button name="gaming"/>
      <Button name="live"/>
      <Button name="sports"/> 
      <Button name="comedy"/>
      <Button name="cricket"/>
      <Button name="football"/>
      <Button name="cooking"/>
      <Button name="Education"/>
    </div>
  );
};

export default Buttonlist;
