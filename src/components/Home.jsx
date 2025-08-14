import React, { useEffect, useState } from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import axios from 'axios';


const Home = () => {
  const [products,setProduct]=useState([])
  useEffect(()=>{
    axios.get("http://localhost:3000/products/")
    .then((res)=>{
      setProduct(res.data)
    }).catch((err)=>{
      console.log(err)
    })
  })

//   const Products=[{
//     title:"Dot & Key Vitamin C + E Super Bright Sunscreen SPF",
//     description:"Dot & Key Vitamin C + E Super Bright Sunscreen SPF 50+++About the Product: 2-in-1 glow + protect SPF 50 sunscreen for even-toned, glowing & protected skin every day. Activates Vitamin D receptors, making it beneficial to be in the sun. Infused with Triple Vitamin C & Sicilian Blood Orange to fight dullness & pigmentation while boosting collagen. Powered by UV filters to protect skin against damaging UVA, UVB & blue light rays.",
//     status:"Available",
//     image:"public/sunscreen.jpg"
//   },
//   {
//     title:"The Derma Co 10% Niacinamide Serum",
//     description:"The Derma Co 10% Niacinamide Face Serum For Acne Marks - 10 ml, 30 ml: Fades Acne Marks – Niacinamide is an anti-inflammatory that works to regulate the amount of acne-causing oil being produced by the glands in your skin. In addition, it regulates skin tone and helps fade the red, purple, and brown marks that acne can leave on the skin. Niacinamide improves skin’s barrier.",
//     status:"Avalible",
//     image:"public/download (1).jpg"
// },
// {
//     title:"Cetaphil Gentle Skin Cleanser (250 ml)",
//     description:"Add the Cetaphil Gentle Skin Cleanser (250 ml) to your beauty regime for healthier skin. This moisturizing face wash, packed with niacinamide, panthenol, and glycerin, helps maintain the skin's natural moisture barrier while effectively removing dirt, makeup, and impurities from the pores.",
//     status:"Avalible",
//     image:"public/facewash.jpg"
// }]

  return (
    <div  style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginTop: '20px' }}>
       {Products.map((product, index) => (
      <Card key={index} sx={{ maxWidth: 400 , marginTop:2}}>
      <CardMedia
        sx={{ height: 250 }}
        image={product.image}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {product.title}

        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {product.description} 
        </Typography>
      </CardContent>
       <p style={{color:'black', textAlign:'justify'}}>Status:</p>
       <p style={{color:'green', textAlign:'justify'}}>Available</p>
      <CardActions>
        <Button variant="contained" style={{backgroundColor:'#040305ff'}}>Add to Cart</Button>
        <Button variant="contained" style={{backgroundColor:'#000000ff'}}>Buy Now</Button>
      </CardActions>
    </Card>
      ))}
    </div>
  )
}

export default Home






