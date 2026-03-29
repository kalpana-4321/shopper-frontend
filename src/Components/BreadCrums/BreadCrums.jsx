import React from 'react'
import './BreadCrums.css'
import arrow_icon from '../../Assets/breadcrum_arrow.png'  // Correct path

export const BreadCrums = (props) => {
    const { Product } = props;
    
    return (
        <div className='breadcrum'>
            HOME <img src={arrow_icon} alt=''/> 
            SHOP <img src={arrow_icon} alt=''/>  
            {Product.category} <img src={arrow_icon} alt=''/> 
            {Product.name}
        </div>
    )
}