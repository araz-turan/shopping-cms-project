import React, { useState } from 'react'
import './AddNewProduct.css'

export default function AddNewProduct({ getAllProducts }) {

    const [newProductName, setNewProductName] = useState('')
    const [newProductPrice, setNewProductPrice] = useState('')
    const [newProductCount, setNewProductCount] = useState('')
    const [newProductImg, setNewProductImg] = useState('')
    const [newProductPopularity, setNewProductPopularity] = useState('')
    const [newProductSale, setNewProductSale] = useState('')
    const [newProductColors, setNewProductColors] = useState('')
    const newProduct = {
        title: newProductName,
        price: newProductPrice,
        count: newProductCount,
        img: newProductImg,
        popularity: newProductPopularity,
        sale: newProductSale,
        colors: newProductColors
    }

    const addNewProduct = (event) => {
        event.preventDefault()
        fetch(`http://localhost:3000/api/products/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newProduct)
        }).then(res => {
            console.log(res)
            res.json()
        })
            .then(result => {
                console.log(result)
                getAllProducts()
                emptyInputs()
            })
    }

    function emptyInputs () {
        setNewProductName('')
        setNewProductPrice('')
        setNewProductCount('')
        setNewProductImg('')
        setNewProductPopularity('')
        setNewProductSale('')
        setNewProductColors('')
    }

    return (
        <>
            <div className="products-main">
                <h1 className='cms-title'>Add new product</h1>

                <form action="#" className='add-products-form'>
                    <div className="add-products-form-wrap">
                        <div className="add-products-form-group">
                            <input type="text" placeholder='Enter the product name.' className='add-products-input' value={newProductName} onChange={(event) => { setNewProductName(event.target.value) }} />
                        </div>
                        <div className="add-products-form-group">
                            <input type="text" placeholder='Enter the price of the product.' className='add-products-input' value={newProductPrice} onChange={(event) => { setNewProductPrice(event.target.value) }} />
                        </div>
                        <div className="add-products-form-group">
                            <input type="text" placeholder='Enter the stock of the product.' className='add-products-input' value={newProductCount} onChange={(event) => { setNewProductCount(event.target.value) }} />
                        </div>
                        <div className="add-products-form-group">
                            <input type="text" placeholder='Enter the product image URL.' className='add-products-input' value={newProductImg} onChange={(event) => { setNewProductImg(event.target.value) }} />
                        </div>
                        <div className="add-products-form-group">
                            <input type="text" placeholder='Enter the product popularity.' className='add-products-input' value={newProductPopularity} onChange={(event) => { setNewProductPopularity(event.target.value) }} />
                        </div>
                        <div className="add-products-form-group">
                            <input type="text" placeholder='Enter the product sales amount.' className='add-products-input' value={newProductSale} onChange={(event) => { setNewProductSale(event.target.value) }} />
                        </div>
                        <div className="add-products-form-group">
                            <input type="text" placeholder='Enter the number of color variations of the product.' className='add-products-input' value={newProductColors} onChange={(event) => { setNewProductColors(event.target.value) }} />
                        </div>
                    </div>
                    <button className='add-products-submit' onClick={addNewProduct}>Submit Product</button>
                </form>
            </div>
        </>
    )
}
