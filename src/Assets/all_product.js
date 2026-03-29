import p1_img from "./P1_Product_i1.png";
import p2_img from "./P2_Product_i2.png";
import p3_img from "./P3_Product_i3.png";
import p4_img from "./P4_Product_i4.png";
import p8_img from "./product_8.png";
import p12_img from "./product_12.png";
import p14_img from "./product_14.png";
import p15_img from "./product_15.png";
import p17_img from "./product_17.png";
import p21_img from "./Product_21.png"; 
import p26_img from "./Product_26.png"; 
import p27_img from "./Product_27.png";
import p28_img from "./Product_28.png"; 
import p29_img from "./Product_29.png";
import p30_img from "./Product_30.png";
import p35_img from "./product_35.png";
import p36_img from "./product_39.png";
import P18_img from "./Product_18.png";
import P19_img from "./Product_19.png";
import P20_img from "./Product_20.png";

let all_product = [
  // Women products
  { id: 1, name: "FlutteStriped r Sleeve Overlap Collar Peplum Hem Blouse", category: "women", image: p1_img, new_price: 50.0, old_price: 80.5 },
  { id: 2, name:"brown shirt", category: "women", image: p2_img, new_price: 85.0, old_price: 120.5 },
  { id: 3, name: "buffer black jacket", category: "women", image: p3_img, new_price: 60.0, old_price: 100.5 },
  { id: 4, name: "crop top", category: "women", image: p4_img, new_price: 100.0, old_price: 150.0 },
  { id: 5, name: "black shirt and jeans jacket ", category: "women", image: p8_img, new_price: 85.0, old_price: 120.5 },
  { id: 6, name: "Striped Flutter Sleeve Overlap Collar Peplum Hem Blouse", category: "women", image: p12_img, new_price: 85.0, old_price: 120.5 },
  // { id: 7, name: "Striped Flutter Sleeve Overlap Collar Peplum Hem Blouse", category: "women", image: p1_img, new_price: 85.0, old_price: 120.5 },
  // { id: 8, name: "Striped Flutter Sleeve Overlap Collar Peplum Hem Blouse", category: "women", image: p8_img, new_price: 85.0, old_price: 120.5 },
  // { id: 9, name: "Striped Flutter Sleeve Overlap Collar Peplum Hem Blouse", category: "women", image: p1_img, new_price: 85.0, old_price: 120.5 },
  // { id: 10, name: "Striped Flutter Sleeve Overlap Collar Peplum Hem Blouse", category: "women", image: p1_img, new_price: 85.0, old_price: 120.5 },
  // { id: 11, name: "Striped Flutter Sleeve Overlap Collar Peplum Hem Blouse", category: "women", image: p1_img, new_price: 85.0, old_price: 120.5 },
  // { id: 12, name: "Striped Flutter Sleeve Overlap Collar Peplum Hem Blouse", category: "women", image: p12_img, new_price: 85.0, old_price: 120.5 },

  // Men products
  { id: 13, name: "white jacket ", category: "men", image: p14_img, new_price: 85.0, old_price: 120.5 },
  { id: 14, name: "black jacket and black pant", category: "men", image: p15_img, new_price: 85.0, old_price: 120.5 },
  { id: 15, name: "jeans jacket and jeans pant ", category: "men", image: p17_img, new_price: 85.0, old_price: 120.5 },
  { id: 16, name: "blue shirt and black pant ", category: "men", image: P18_img, new_price: 85.0, old_price: 120.5 },
  { id: 17, name: "sky blue and white pant", category: "men", image: P19_img, new_price: 85.0, old_price: 120.5 },
  { id: 18, name: "blue shirt and gray pant ", category: "men", image: P20_img, new_price: 85.0, old_price: 120.5 },
  // { id: 19, name: "Men Green Solid Zippered Full-Zip Slim Fit Bomber Jacket", category: "men", image: p14_img, new_price: 85.0, old_price: 120.5 },
  // { id: 20, name: "Men Green Solid Zippered Full-Zip Slim Fit Bomber Jacket", category: "men", image: p15_img, new_price: 85.0, old_price: 120.5 },
  // { id: 21, name: "Men Green Solid Zippered Full-Zip Slim Fit Bomber Jacket", category: "men", image: p17_img, new_price: 85.0, old_price: 120.5 },
  // { id: 22, name: "Men Green Solid Zippered Full-Zip Slim Fit Bomber Jacket", category: "men", image: p14_img, new_price: 85.0, old_price: 120.5 },
  // { id: 23, name: "Men Green Solid Zippered Full-Zip Slim Fit Bomber Jacket", category: "men", image: p15_img, new_price: 85.0, old_price: 120.5 },
  // { id: 24, name: "Men Green Solid Zippered Full-Zip Slim Fit Bomber Jacket", category: "men", image: p17_img, new_price: 85.0, old_price: 120.5 }, // Duplicate category fixed here

  // Kids products
  { id: 25, name: "Boys Orange Colourblocked Hooded Sweatshirt", category: "kid", image: p28_img, new_price: 85.0, old_price: 120.5 },
  { id: 26, name: "Boys black kurtha and red saruwal", category: "kid", image: p26_img, new_price: 85.0, old_price: 120.5 },
  { id: 27, name: "Girls pink kurthi and pink saruwal", category: "kid", image: p27_img, new_price: 85.0, old_price: 120.5 },
  { id: 28, name: "Boys green shirt and jeans", category: "kid", image: p21_img, new_price: 85.0, old_price: 120.5 },
  { id: 29, name: "Boys white shirt and gray pant", category: "kid", image: p29_img, new_price: 85.0, old_price: 120.5 },
  { id: 30, name: "Girls white top and frok", category: "kid", image: p30_img, new_price: 85.0, old_price: 120.5 },
  { id: 31, name: "Extra Item 1", category: "kid", image: p35_img, new_price: 85.0, old_price: 120.5 },
  // { id: 32, name: "Extra Item 2", category: "kid", image: p36_img, new_price: 85.0, old_price: 120.5 },
];

export default all_product;