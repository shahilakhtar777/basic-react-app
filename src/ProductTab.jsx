import Product from "./Product.jsx";

function ProductTab(){
    let nasa = ["hi-tech","durable","fast"];
    let nasa2 = {a:"hi-tech",b:"durable", c:"fast"}
    console.log(nasa);
    return(
        <>
          <Product title="phone" price= "34,000" features="nasa" nasa2="nasa2"/>
            <Product title= "laptop" price= "98,000"/>
             <Product title="pen" price= "1"/>
        </>
    );
} 

export default ProductTab;