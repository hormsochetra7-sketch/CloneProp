// import React, { Children } from 'react'
// import Child from "./Child"
import Card from './Card'
import P1 from "./assets/img/p1.jpg"
import P2 from "./assets/img/p2.jpg"
import Children from './Children'
const products=[
  {title:"Shoes",price:"50",desc:"Rubber Shoes Best Quility",discount:10,image:P1},
  {title:"Samba-Shoes",price:"90",desc:"Cutton Fabric",discount:10,image:P2},
  {title:"Shoes",price:"50",desc:"Rubber Shoes Best Quility",discount:10,image:P1},
  {title:"Samba-Shoes",price:"90",desc:"Cutton Fabric",discount:10,image:P2}
]
const App = () => {
  return (
    <>
    <div className='container'>
      {
      products.map((p)=> (
       <Card 
       title={p["title"]}
       image={p["image"]}
       price={p["price"]}
       desc={p["desc"]}
       discount={p["discount"]}
       />

    ))
    }
    </div>
{/* Endddddddd */}
    <Children>
      <h1>This Elemnt pass To Parent </h1>
    </Children>
    </>
  )
}

export default App