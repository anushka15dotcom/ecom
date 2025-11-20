import { useSearchParams } from "react-router-dom";
import App1 from "../App1";
function Reg() {
    const [data,setData]= useSearchParams();
    console.log(data.get("name"));
     console.log(data.get("age"));
    return (
       <>
            <p>This is Reg page</p>
            <button
            onClick={()=> setData({name:"abc",age:data.get('age')})}>Change</button>
        </>
    )
}
export default Reg;