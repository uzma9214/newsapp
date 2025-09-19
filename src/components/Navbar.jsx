import React, { useContext } from 'react'
import ThemeContext from '../Providers/theme/ThemeContext';
// import { FaBars } from "react-icons/fa";





const Navbar = () => {
const {theme} = useContext(ThemeContext)

  return (
    <>
     <nav className= {
      theme 
      ? 'w-full flex bg-black shadow-lg py-4 uppercase px-12  item-center justify-between'
     :'w-full flex bg-sky-600 py-4 uppercase px-12  item-center justify-between'}
     >
    <h1 className='text-white text-lg font-bold'>TAZA-KHABAR</h1>
  
{/* <div className='text-white font-semibold flex  space-x-10'>
<a className='bg-lime-800 rounded-md px-2 py-1' href="#">Sports</a>
<a className='bg-lime-800 rounded-md px-2 py-1' href="#">Business</a>
<a className='bg-lime-800 rounded-md px-2 py-1' href="#">Politics</a>
<a  className='bg-lime-800 rounded-md px-2 py-1'href="#">Entertainment</a>

</div> */}
  </nav>


{/* <nav className='md:hidden bg-gray-900 py-4 px-8 flex flex-col item-center justify-between space-y-8'>
<h1 className='text-white text-center text-lg font-bold'>
    Taza-khabar
</h1> */}


  {/* <ul className= 'w-full text-white text-center flex-col space-y-5'>
    <li className='hover:bg-lime-800 w-full rounded-md p-2'>
        <a href="#">Sports</a>
    </li>
    <li className='hover:bg-lime-800 w-full rounded-md p-2'>
        <a href="#">Business</a>
        </li>
    <li className='hover:bg-lime-800 w-full rounded-md p-2'>
        <a href="#">Politics</a>
        </li>
    <li className='hover:bg-lime-800 w-full rounded-md p-2'>
        <a href="#">Entertainment</a>
        </li>
    
 </ul>    */}

{/* </nav> */}

</>
  );
};

export default Navbar;
