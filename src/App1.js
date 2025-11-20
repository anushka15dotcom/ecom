import { useEffect,useState } from "react";
import Cardlist from "./Cardlist";
import { useApi } from "./useApi";

function App1(){
    // const[products,setProducts]=useState([]);
    const[url,setUrl] = useState('http://localhost:3000/products');
    const {products,loading} = useApi(url);

//  useEffect(() => {
//         fetch(url)
//             .then(d => d.json())
//             .then(res => setProducts(res));
//     }, [url])
//     console.log(products);
    return(
        <>
        <div id="btn1">
            <button className="btn btn-success b1"
            onClick={()=>setUrl("http://localhost:3000/products")}
            >Allproducts</button>
            <button className="btn btn-danger b1"
            onClick={()=>setUrl("http://localhost:3000/products?category=mobile")}
            >Mobile</button>
            <button className="btn btn-primary b1"
             onClick={()=>setUrl("http://localhost:3000/products?category=washing_machine")}
            >Washing Machine</button>
            <button className="btn btn-warning b1"
             onClick={()=>setUrl("http://localhost:3000/products?category=watch")}
             >Watch</button>
            <button className="btn btn-info b1"
             onClick={()=>setUrl("http://localhost:3000/products?category=tv")}
             >TVs</button>
        </div>
        <div className="c">
            {
            loading && <div class="spinner-border text-info"></div>
            }
        <Cardlist products1= {products}/>
        </div>
        </>
    )
}
export default App1;