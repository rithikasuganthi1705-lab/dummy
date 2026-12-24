import React from 'react'
import "./Card.css"
import { useState } from 'react';

function Card(props) {
    function addToCart()
    {
        alert(props.name + "added to Cart 🛒");
    }

    let [count , setCount] = useState(0);
    // let count =0;

    let increase = () =>{
        setCount(count+1);
    }

    let decrease = () =>{
        if(count >0)
        {
            setCount(count-1);
        }
    }
  return (
    <>
    <div className='card-continer'>
        <div className='card-img'>
            <img src={props.img} alt={props.name}/>
        </div>
        <div className='card-content'>
            <h1 className='card-name'>{props.name}</h1>
            <p className='card-description'>{props.description}</p>
            <p className='card-price'>{props.price}</p>
            <p className='card-rating'>{props.rating}</p>
            <div className='count-section'>
                <button className='dec' onClick={decrease}>-</button>
                <p className='initial-count'>{count}</p>
                <button className='inc' onClick={increase}>+</button>
            </div>
            <button className='card-btn' onClick={addToCart}>Add to Cart 🛒</button>
        </div>
    </div>
    </>
  )
}

export default Card