import React, { useEffect, useState } from 'react'
import { HiOutlineCurrencyDollar } from "react-icons/hi";
import Errorbox from '../Errorbox/Errorbox'
import DeleteModal from '../DeleteModal/DeleteModal'
import EditModal from '../EditModal/EditModal'
import DetailsModal from '../DetailsModal/DetailsModal';

import './Users.css'

export default function Users() {

  const [allUsers, setallUsers] = useState([])
  const [isShowDeleteModal, setIsShowDeleteModal] = useState(false)
  const [isShowEditModal, setIsShowEditModal] = useState(false)
  const [isShowDetailsModal, setIsShowDetailsModal] = useState(false)
  const [mainUserInfo, setMainUserInfo] = useState({})
  const [userID, setUserID] = useState(null)
  const [newFirstname, setNewFirstname] = useState('')
  const [newLastname, setNewLastname] = useState('')
  const [newUsername, setNewUsername] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [newPhonenumber, setNewPhonenumber] = useState('')
  const [newCity, setNewCity] = useState('')
  const [newEmail, setNewEmail] = useState('')
  const [newAddress, setNewAddress] = useState('')
  const [newScore, setNewScore] = useState('')
  const [newBuy, setNewBuy] = useState('')

  useEffect(() => {
    getAllUsers()
  }, [])

  function getAllUsers() {
    fetch('http://localhost:3000/api/users/')
      .then(res => res.json())
      .then(result => {
        setallUsers(result)
      })
  }

  const cancelDeleteModal = () => {
    setIsShowDeleteModal(false)
  }

  const deleteUser = () => {
    fetch(`http://localhost:3000/api/users/${userID}`, {
      method: 'DELETE'
    }).then(res => {
      res.json()
    })
      .then(result => {
        console.log(result)
        setIsShowDeleteModal(false)
        getAllUsers()
      })
  }

  const closeEditModal = () => {
    setIsShowEditModal(false)
  }

  const updateUser = (event) => {
    event.preventDefault()
    const mainUpdateUser = {
      firsname: newFirstname,
      lastname: newLastname,
      username: newUsername,
      password: newPassword,
      phone: newPhonenumber,
      city: newCity,
      email: newEmail,
      address: newAddress,
      score: newScore,
      buy: newBuy
    }

    fetch(`http://localhost:3000/api/users/${userID}`, {
      method: 'PUT',
      header: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(mainUpdateUser)
    }).then(res => res.json())
      .then(result => {
        console.log(result)
        setIsShowEditModal(false)
        getAllUsers()
      })
  }

  const closeDetailsModal = () => {
    setIsShowDetailsModal(false)
  }

  return (
    <div className='cms-main'>
      <h1 className='cms-title'>Users List</h1>
      {!allUsers.length ? (
        <Errorbox msg='No users found.' />
      ) : (
        <table className='cms-table'>
          <thead>
            <tr>
              <th>Firstname & Lastname</th>
              <th>Username</th>
              <th>Password</th>
              <th>Phone Number</th>
              <th>Email</th>
              <th>Options</th>
            </tr>
          </thead>
          <tbody>
            {allUsers.map(user => (
              <tr key={user.id}>
                <td>{user.firsname + ' ' + user.lastname}</td>
                <td>{user.username}</td>
                <td>{user.password}</td>
                <td>{user.phone}</td>
                <td>{user.email}</td>
                <td className='cms-table-btns'>
                  <button className='cms-btn' onClick={() => {
                    setIsShowDeleteModal(true)
                    setUserID(user.id)
                  }}>Delete</button>
                  <button className='cms-btn' onClick={() => {
                    setIsShowDetailsModal(true)
                    setMainUserInfo(user)
                  }}>Details</button>
                  <button className='cms-btn' onClick={() => {
                    setIsShowEditModal(true)
                    setNewFirstname(user.firsname)
                    setNewLastname(user.lastname)
                    setNewUsername(user.username)
                    setNewPassword(user.password)
                    setNewPhonenumber(user.phone)
                    setNewCity(user.city)
                    setNewEmail(user.email)
                    setNewAddress(user.address)
                    setNewScore(user.score)
                    setNewBuy(user.buy)
                  }}>Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {
        isShowDeleteModal && (
          <DeleteModal title='Are you sure you want to delete?' cancelAction={cancelDeleteModal} submitAction={deleteUser} >
          </DeleteModal>
        )
      }

      {
        isShowEditModal && (
          <EditModal children={allUsers} onClose={closeEditModal} onSubmit={updateUser}>
            <div className="edit-user-info">

              <div className="edit-user-info-input-group">
                <span>
                  <HiOutlineCurrencyDollar />
                </span>
                <input type="text" className="edit-user-info-input" placeholder='Enter the new value.' value={newFirstname} onChange={(event) => setNewFirstname(event.target.value)} />
              </div>
              <div className="edit-user-info-input-group">
                <span>
                  <HiOutlineCurrencyDollar />
                </span>
                <input type="text" className="edit-user-info-input" placeholder='Enter the new value.' value={newLastname} onChange={(event) => setNewLastname(event.target.value)} />
              </div>
              <div className="edit-user-info-input-group">
                <span>
                  <HiOutlineCurrencyDollar />
                </span>
                <input type="text" className="edit-user-info-input" placeholder='Enter the new value.' value={newUsername} onChange={(event) => setNewUsername(event.target.value)} />
              </div>
              <div className="edit-user-info-input-group">
                <span>
                  <HiOutlineCurrencyDollar />
                </span>
                <input type="text" className="edit-user-info-input" placeholder='Enter the new value.' value={newPassword} onChange={(event) => setNewPassword(event.target.value)} />
              </div>
              <div className="edit-user-info-input-group">
                <span>
                  <HiOutlineCurrencyDollar />
                </span>
                <input type="text" className="edit-user-info-input" placeholder='Enter the new value.' value={newPhonenumber} onChange={(event) => setNewPhonenumber(event.target.value)} />
              </div>
              <div className="edit-user-info-input-group">
                <span>
                  <HiOutlineCurrencyDollar />
                </span>
                <input type="text" className="edit-user-info-input" placeholder='Enter the new value.' value={newCity} onChange={(event) => setNewCity(event.target.value)} />
              </div>
              <div className="edit-user-info-input-group">
                <span>
                  <HiOutlineCurrencyDollar />
                </span>
                <input type="text" className="edit-user-info-input" placeholder='Enter the new value.' value={newEmail} onChange={(event) => setNewEmail(event.target.value)} />
              </div>
              <div className="edit-user-info-input-group">
                <span>
                  <HiOutlineCurrencyDollar />
                </span>
                <input type="text" className="edit-user-info-input" placeholder='Enter the new value.' value={newAddress} onChange={(event) => setNewAddress(event.target.value)} />
              </div>
              <div className="edit-user-info-input-group">
                <span>
                  <HiOutlineCurrencyDollar />
                </span>
                <input type="text" className="edit-user-info-input" placeholder='Enter the new value.' value={newScore} onChange={(event) => setNewScore(event.target.value)} />
              </div>
              <div className="edit-user-info-input-group">
                <span>
                  <HiOutlineCurrencyDollar />
                </span>
                <input type="text" className="edit-user-info-input" placeholder='Enter the new value.' value={newBuy} onChange={(event) => setNewBuy(event.target.value)} />
              </div>
            </div>
          </EditModal>
        )
      }

      {
        isShowDetailsModal && (
          <DetailsModal children={mainUserInfo} onHide={closeDetailsModal}>
            <table className='cms-table'>
              <thead>
                <tr>
                  <th>Username</th>
                  <th>City</th>
                  <th>Address</th>
                  <th>Score</th>
                  <th>Buy</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{mainUserInfo.username}</td>
                  <td>{mainUserInfo.city}</td>
                  <td>{mainUserInfo.address}</td>
                  <td>{mainUserInfo.score}</td>
                  <td>{mainUserInfo.buy}</td>
                </tr>
              </tbody>
            </table>
          </DetailsModal>
        )
      }
    </div>
  )
}
