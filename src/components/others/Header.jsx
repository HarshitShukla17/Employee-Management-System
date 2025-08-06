import React from 'react'


const Header = (props) => {
  
  const handleLogout = () => {
    // Perform logout logic here
    localStorage.setItem("loggedInUser", '');
    props.changeUser(null);
    // window.location.reload(); // Reload the page to reflect the changes
  }

  return (
    <div className='flex items-end justify-between'>
      <h1 className='text-2xl font-medium'>Hello <br/><span className='text-3xl'>{props?.data?.firstName || "Guest"} 👋</span></h1>
      <button onClick={handleLogout}className='bg-red-500 text-white text-lg font-medium px-5 py-2 rounded-sm cursor-pointer'>Logout</button>
    </div>
  )
}

export default Header
