import React, { useContext } from 'react';
import { useParams } from 'react-router-dom';
import { ShopContext } from '../Context/ShopContext';
import { BreadCrums } from '../Components/BreadCrums/BreadCrums';
import { ProductDisplay } from '../Components/ProductDisplay/ProductDisplay';
import { DescriptionBox } from '../Components/DescriptionBox/DescriptionBox';
import { RelatedProducts } from '../Components/RelatedProducts/RelatedProducts';
import { Navbar } from '../Components/Navbar/Navbar';

export const Product = () => {

  const { all_product } = useContext(ShopContext);
  const { productId } = useParams();

  const product = all_product.find((e) => e.id === Number(productId));

  if (!product) {
    
    return <div style={{padding:"100px"}}>Product Not Found</div>;
  }

  return (
    <div>
         <Navbar/>
      <BreadCrums Product={product}/>
      <ProductDisplay Product={product}/>
      <DescriptionBox/>
      <RelatedProducts/>
    </div>
  );
};

export default Product;