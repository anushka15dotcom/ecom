
import { useState } from "react";

function Login(){
    const[username,setUsername] = useState("anuu");
    const onSubmitHandler = (event)=>{
        event.preventDefault();
        console.log(username);
    }
    const onChangeHandler = (event)=>{
        setUsername(event.target.value)
        console.log(username);
    }
    return(
        <>
           <form onSubmit={onSubmitHandler}>
            <input type="text"
            name="username"
            onChange={onChangeHandler}
            value={username} />
            <button>submit</button>
           </form>
            
        </>
    )
}
export default Login;