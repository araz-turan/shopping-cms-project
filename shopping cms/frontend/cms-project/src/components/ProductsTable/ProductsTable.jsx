import React, { useEffect, useState } from 'react'
import './ProductsTable.css'
import { HiOutlineCurrencyDollar } from "react-icons/hi";
import DeleteModal from '../DeleteModal/DeleteModal'
import DetailsModal from '../DetailsModal/DetailsModal'
import EditModal from '../EditModal/EditModal'
import Errorbox from '../Errorbox/Errorbox'


export default function ProductsTable({ allProducts, getAllProducts }) {

    const [isShowDeleteModal, setIsShowDeleteModal] = useState(false)
    const [isShowDetailModal, setIsShowDetailModal] = useState(false)
    const [isShowEditModal, setIsShowEditModal] = useState(false)
    const [productID, setProductID] = useState(null)
    const [mainProductInfo, setMainProductInfo] = useState({})

    const [newTitle, setnewTitle] = useState('')
    const [newPrice, setnewPrice] = useState('')
    const [newCount, setnewCount] = useState('')
    const [newImg, setnewImg] = useState('')
    const [newPopularity, setnewPopyilarity] = useState('')
    const [newSales, setnewSales] = useState('')
    const [newColors, setnewColors] = useState('')


    const deleteModalCancelAction = () => {
        setIsShowDeleteModal(false)
    }

    const deleteModalSubmitAction = () => {
        console.log(productID)
        fetch(`http://localhost:3000/api/products/${productID}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            }
        }).then(res => {
            console.log(res)
            res.json()
        })
            .then(result => {
                console.log(result)
                setIsShowDeleteModal(false)
                getAllProducts()
            })
    }

    const closeDetailsModal = () => {
        setIsShowDetailModal(false)
    }

    const updateProductInfo = (event) => {
        event.preventDefault()

        const productsNewInfo = {
            title: newTitle,
            price: newPrice,
            count: newCount,
            img: newImg,
            popularity: newPopularity,
            sale: newSales,
            colors: newColors
        }

        fetch(`http://localhost:3000/api/products/${productID}`, {
            method: "PUT",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(productsNewInfo)
        }).then(res => {
            console.log(res)
            res.json()
        })
            .then(result => {
                console.log(result)
                getAllProducts()
                setIsShowEditModal(false)
            })

    }

    return (
        <>
            {
                allProducts.length ? (
                    <table className='products-table'>
                        <thead>
                            <tr className="products-table-heading-tr">
                                <th>Image</th>
                                <th>Name</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th>Options</th>
                            </tr>
                        </thead>


                        <tbody>
                            {
                                allProducts.map(product => (
                                    <tr key={product.id} className='products-table-body-tr'>
                                        <td>
                                            <img src={product.img} alt="sweatshirt img" className='products-table-img' />
                                        </td>
                                        <td>{product.title}</td>
                                        <td>${product.price}</td>
                                        <td>{product.count}</td>
                                        <td className='product-table-btns'>
                                            <button className='products-table-btn' onClick={() => {
                                                setIsShowDetailModal(true)
                                                setMainProductInfo(product)
                                            }}>Details</button>
                                            <button className='products-table-btn' onClick={() => {
                                                setIsShowDeleteModal(true)
                                                setProductID(product.id)
                                            }}>Delete</button>
                                            <button className='products-table-btn' onClick={() => {
                                                setIsShowEditModal(true)
                                                setProductID(product.id)
                                                setnewTitle(product.title)
                                                setnewPrice(product.price)
                                                setnewCount(product.count)
                                                setnewImg(product.img)
                                                setnewPopyilarity(product.popularity)
                                                setnewSales(product.sale)
                                                setnewColors(product.colors)
                                            }}>Edit</button>
                                        </td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table >
                ) : (
                    <Errorbox msg='No products found.' />
                )
            }

            {isShowDeleteModal && (
                <DeleteModal submitAction={deleteModalSubmitAction} cancelAction={deleteModalCancelAction} title='Are you sure you want to delete?' />
            )}
            {isShowDetailModal && (
                <DetailsModal onHide={closeDetailsModal} children={mainProductInfo} >
                    <table className='cms-table'>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Colors</th>
                                <th>Price</th>
                                <th>Popularity</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>{mainProductInfo.title}</td>
                                <td>{mainProductInfo.colors}</td>
                                <td>${mainProductInfo.price}</td>
                                <td>{mainProductInfo.popularity}%</td>
                            </tr>
                        </tbody>
                    </table>
                </DetailsModal>
            )}
            {isShowEditModal && (
                <EditModal onClose={() => setIsShowEditModal(false)} onSubmit={updateProductInfo} children={mainProductInfo} >
                    <div className="edit-products-form-group">
                        <span>
                            <HiOutlineCurrencyDollar />
                        </span>
                        <input type="text" placeholder='Enter the new Title.' className='edit-product-input' value={newTitle} onChange={(event) => setnewTitle(event.target.value)} />
                    </div>
                    <div className="edit-products-form-group">
                        <span>
                            <HiOutlineCurrencyDollar />
                        </span>
                        <input type="text" placeholder='Enter the new Price.' className='edit-product-input' value={newPrice} onChange={(event) => setnewPrice(event.target.value)} />
                    </div>
                    <div className="edit-products-form-group">
                        <span>
                            <HiOutlineCurrencyDollar />
                        </span>
                        <input type="text" placeholder='Enter the new Stock.' className='edit-product-input' value={newCount} onChange={(event) => setnewCount(event.target.value)} />
                    </div>
                    <div className="edit-products-form-group">
                        <span>
                            <HiOutlineCurrencyDollar />
                        </span>
                        <input type="text" placeholder='Enter the new URL.' className='edit-product-input' value={newImg} onChange={(event) => setnewImg(event.target.value)} />
                    </div>
                    <div className="edit-products-form-group">
                        <span>
                            <HiOutlineCurrencyDollar />
                        </span>
                        <input type="text" placeholder='Enter the new Popularity.' className='edit-product-input' value={newPopularity} onChange={(event) => setnewPopyilarity(event.target.value)} />
                    </div>
                    <div className="edit-products-form-group">
                        <span>
                            <HiOutlineCurrencyDollar />
                        </span>
                        <input type="text" placeholder='Enter the new Sales Amount.' className='edit-product-input' value={newSales} onChange={(event) => setnewSales(event.target.value)} />
                    </div>
                    <div className="edit-products-form-group">
                        <span>
                            <HiOutlineCurrencyDollar />
                        </span>
                        <input type="text" placeholder='Enter the new Color Variations.' className='edit-product-input' value={newColors} onChange={(event) => setnewColors(event.target.value)} />
                    </div>
                </EditModal>
            )}
        </>
    )
}
