import { useRouteError } from "react-router-dom";

function Error (){
    const err = useRouteError();
    console.log(err);
    return(
         <>
         {/* <h1>{err.status}</h1> */}
        <h2>{err.statusText}</h2>
        <p>{err.data}</p>
        <img src="https://img.freepik.com/premium-photo/digital-error-message-red-blue-neon-lights_1009781-4833.jpg"/>
        </>
    )
}
export default Error;