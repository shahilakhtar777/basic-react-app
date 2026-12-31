import Product from "./Product.jsx";

function ProductTab(){
    let nasa = ["hi-tech","durable","fast"];
    return(
        <>
          <Product title="phone" price= "34,000"/>
            <Product title= "laptop" price= "98,000"/>
             <Product title="pen" price= "1"/>
        </>
    );
} 

export default ProductTab;