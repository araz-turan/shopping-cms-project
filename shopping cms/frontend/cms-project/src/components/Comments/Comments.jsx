import React, { useEffect, useState } from 'react'
import Errorbox from '../Errorbox/Errorbox'
import DetailsModal from '../DetailsModal/DetailsModal'
import DeleteModal from '../DeleteModal/DeleteModal'
import EditModal from '../EditModal/EditModal'

import './Comments.css'

export default function Comments() {

  const [allComments, setAllComments] = useState([])
  const [isShowDetailsModal, setIsShowDetailsModal] = useState(false)
  const [isShowDeleteModal, setIsShowDeleteModal] = useState(false)
  const [isShowEditModal, setIsShowEditModal] = useState(false)
  const [isShowAcceptModal, setIsShowAcceptModal] = useState(false)
  const [isShowRejectModal, setIsShowRejectModal] = useState(false)
  const [mainCommentBody, setMainCommentBody] = useState(null)
  const [commentID, setCommentID] = useState('')

  useEffect(() => {
    getAllComments()
  }, [])

  function getAllComments() {
    fetch(`http://localhost:3000/api/comments`)
      .then(res => res.json())
      .then(result => setAllComments(result))
  }

  const closeDetailsModal = () => {
    setIsShowDetailsModal(false)
  }

  const closeDeleteModal = () => {
    setIsShowDeleteModal(false)
  }

  const deleteComment = () => {
    fetch(`http://localhost:3000/api/comments/${commentID}`, {
      method: 'DELETE'
    }).then(res => res.json())
      .then(result => {
        console.log(result)
        setIsShowDeleteModal(false)
        getAllComments()
      })
  }

  const closeEditModal = () => {
    setIsShowEditModal(false)
  }

  const updateComment = (event) => {
    event.preventDefault()
    fetch(`http://localhost:3000/api/comments/${commentID}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        body: mainCommentBody
      })
    }).then(res => res.json())
      .then(result => {
        console.log(result)
        setIsShowEditModal(false)
        getAllComments()
      })
  }

  const closeAcceptModal = () => {
    setIsShowAcceptModal(false)
  }

  const acceptComment = () => {
    fetch(`http://localhost:3000/api/comments/accept/${commentID}`, {
      method: "POST"
    }).then(res => res.json())
      .then(result => {
        console.log(result)
        setIsShowAcceptModal(false)
        getAllComments()
      })
  }

  const closeRejectModal = () => {
    setIsShowRejectModal(false)
  }

  const rejectComment = () => {
    fetch(`http://localhost:3000/api/comments/reject/${commentID}`, {
      method: "POST"
    }).then(res => res.json())
      .then(result => {
        console.log(result)
        setIsShowRejectModal(false)
        getAllComments()
      })
  }

  return (
    <div className='cms-main'>
      <h1 className='cms-title'>Comments List</h1>
      {!allComments.length ? (
        <Errorbox msg='No comments found.' />
      ) : (
        <table className='cms-table'>
          <thead>
            <tr>
              <th>Username</th>
              <th>Product</th>
              <th>Comment</th>
              <th>Date</th>
              <th>Time</th>
              <th>Options</th>
            </tr>
          </thead>
          <tbody>
            {allComments.map(comment => (
              <tr key={comment.id}>
                <td>{comment.userID}</td>
                <td>{comment.productID}</td>
                <td><button className='cms-btn' onClick={() => {
                  setIsShowDetailsModal(true)
                  setMainCommentBody(comment.body)
                }}>See Comment</button></td>
                <td>{comment.date}</td>
                <td>{comment.hour}</td>
                <td className='comment-table-btns'>
                  <button className='cms-btn' onClick={() => {
                    setIsShowDeleteModal(true)
                    setCommentID(comment.id)
                  }}>Delete</button>
                  <button className='cms-btn' onClick={() => {
                    setIsShowEditModal(true)
                    setMainCommentBody(comment.body)
                    setCommentID(comment.id)
                  }}>Edit</button>
                  <button className='cms-btn'>Answer</button>
                  {!comment.isAccept ? (
                    <button className='cms-btn' onClick={() => {
                      setIsShowAcceptModal(true)
                      setCommentID(comment.id)
                    }}>Confirm</button>
                  ) : (
                    <button className='cms-btn' onClick={() => {
                      setIsShowRejectModal(true)
                      setCommentID(comment.id)
                    }}>Reject</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {
        isShowDetailsModal && (
          <DetailsModal onHide={closeDetailsModal}>
            <p className='text-modal'>
              {mainCommentBody}
              <button onClick={closeDetailsModal} className='text-modal-close-btn'>Close</button>
            </p>
          </DetailsModal>
        )
      }

      {
        isShowDeleteModal && (
          <DeleteModal cancelAction={closeDeleteModal} submitAction={deleteComment} title='Are you sure you want to delete?' />
        )
      }

      {
        isShowEditModal && (
          <EditModal onClose={closeEditModal} onSubmit={updateComment}>
            <textarea value={mainCommentBody} onChange={event => setMainCommentBody(event.target.value)}>
            </textarea>
            <button className='edit-form-close' onClick={closeEditModal}>Close</button>
          </EditModal>
        )
      }

      {
        isShowAcceptModal && (
          <DeleteModal cancelAction={closeAcceptModal} submitAction={acceptComment} title='Are sure you want to confirm?' />
        )
      }
      {
        isShowRejectModal && (
          <DeleteModal cancelAction={closeRejectModal} submitAction={rejectComment} title='Are sure you want to reject?' />
        )
      }
    </div>
  )
}
