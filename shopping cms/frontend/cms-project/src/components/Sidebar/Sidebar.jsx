import React from 'react'
import { GoHome } from "react-icons/go";
import { Link, NavLink } from 'react-router-dom';

import { FiShoppingCart } from "react-icons/fi";
import { BiCommentDetail } from "react-icons/bi";
import { LuUsers } from "react-icons/lu";
import { MdOutlineShoppingBag } from "react-icons/md";
import { RiDiscountPercentLine } from "react-icons/ri";

import './Sidebar.css'


export default function Sidebar() {
    return (
        <div className='sidebar'>
            <h1 className='sidebar-title'>Welcome to your dashboard</h1>

            <ul className="sidebar-links">
                <NavLink to={'/'}>
                    <GoHome className='icon' />
                    Main page
                </NavLink>
                <NavLink to={'/products'}>
                    <FiShoppingCart className='icon' />
                    Products
                </NavLink>
                <NavLink to={'/comments'}>
                    <BiCommentDetail className='icon' />
                    Comments
                </NavLink>
                <NavLink to={'/users'}>
                    <LuUsers className='icon' />
                    Users
                </NavLink>
                <NavLink to={'/orders'}>
                    <MdOutlineShoppingBag className='icon' />
                    Orders
                </NavLink>
                <NavLink to={'/discounts'}>
                    <RiDiscountPercentLine className='icon' />
                    Discounts
                </NavLink>
            </ul>
        </div>
    )
}
