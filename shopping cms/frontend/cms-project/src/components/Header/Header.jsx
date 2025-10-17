import React from 'react'
import { IoMdNotificationsOutline } from "react-icons/io";
import { TbBrightnessDown } from "react-icons/tb";
import { FiSearch } from "react-icons/fi";
import './Header.css'

export default function Header() {
  return (
    <div className='header'>
        <div className="admin-profile">
            <img src='./img/1740412434598.jpg' alt="Admin Profile" />
            <div>
                <h1>Araz Reyhani M.</h1>
                <h3>Frontend and DevSecOps Developer</h3>
            </div>
        </div>

        <div className="header-left-section">
            <div className="search-box">
                <input type="text" placeholder='search...' />
                <button><FiSearch /></button>
            </div>

            <button className='header-left-icon'>
                <IoMdNotificationsOutline />
                </button>
            <button className='header-left-icon'>
                <TbBrightnessDown />
            </button>
        </div>
    </div>
  )
}
