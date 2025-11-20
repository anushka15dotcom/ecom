// import { useState } from "react";

import { useForm } from "react-hook-form";

// function About() {

//    const [formData,setformData]= useState({
//           fname:'',
//           lname:'',
//           email:'',
//           password:'',
//           address:'',
//           city:'',
//           subscribe:false

//     });

//     const [error,setError]= useState({});


//     const onSubmitHandler = (event)=>{
//         event.preventDefault();
//         console.log(formData);
//         if(formData.fname === ''|| formData.fname === null){
//             // alert("Cant be blank");
//              setError({
//                 fname:'Cant be blank'
//             })
//         }
//         else if (formData.password.length <3 || formData.password.length > 9){
//             // alert("Should be in range");
//             setError({
//                 paas :'should be in range'
//             })
//         }
//         else{
//             console.log(formData);
//         }
//          return;
//     }

//     const onChangeHandler = (event)=>{
//         setformData({
//             ...formData,
//             [event.target.name]: event.target.type==='checkbox'? event.target.checked : event.target.value
//         })
//     }
//     return (
//         <>
//             <form onSubmit={onSubmitHandler}>
//                 <input name="fname"
//                 onChange={onChangeHandler}
//                 value={formData.fname}/><br/><br/>
//                 <p style={{color:'red'}}>{error.fname}</p>

//                 <input name="lname"
//                 onChange={onChangeHandler}
//                 value={formData.lname}/><br/><br/>

//                 <input name="email"
//                 onChange={onChangeHandler}
//                 value={formData.email}/><br/><br/>

//                 <input name="password"
//                 onChange={onChangeHandler}
//                 value={formData.password}/><br/><br/>
//                 <p style={{color:'red'}}>{error.fname}</p>

//                 <textarea name="address"
//                 onChange={onChangeHandler}
//                 value={formData.address}/><br/><br/>

//                 <select name="city"
//                 onChange={onChangeHandler}
//                 value={formData.city}><br/><br/>

//                 <option value="Pune">Pune</option>
//                 <option value="Kolhapur">Kolhapur</option>
//                 <option value="Punjab">Punjab</option>
//                 </select>
//                 <br/><br/>

//                 <input type="checkbox"
//                 name="subscribe"
//                 onChange={onChangeHandler}
//                 value={formData.city}/><br/><br/>
                

//                 <button>Submit</button>
//             </form>
//                <p>{JSON.stringify(formData)}</p>
          
//         </>
//     )
// }
// export default About;


function About(){
    const { register, handleSubmit, formState: { errors } } = useForm();


    const myonSubmit = (data)=>{
        console.log(data);
    }
    console.log(errors);
    return(
        <>
        <form onSubmit={handleSubmit(myonSubmit)}>
<input 
{...register('fname',{required:"Cannot be blank",
    maxLength:{
        value:10,
        message:"Should be 10"
    },
   minLength:{
value:3,
message:"Should be greater than 3"
   }
})}
/><br/> <br/>
<input
{...register('lname',{required:"Can not be blank"})}
/> <br/> <br/>
{errors.lname && <span style={{color:'red'}}>{errors.lname.message}</span>}
{/* <input type="checkbox"
{...register('subscribed')}
/> */}
<input type="email"
{...register('email')}
/>
<br/><br/>

 <input type="password"
{...register('password',{required:"Cannot be blank",
    pattern:{
        value:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        message: "Password must include uppercase, lowercase, number & special char"
    }
})}
/><br/><br/>

<input name="number"
{...register('age',{required:"Cannot be blank",
    min:{
        value:18,
        message:"Minimum age Should be 18"
    },
    max:{
        value:65,
        message:" Maximin Age Should be 18"
    }
})}
/>
{errors.age &&<span style={{color:'red'}}>{errors.age.message}</span>}
<br/><br/>
 <textarea name="address"
{...register('subscribed')}
/>
<br/><br/>
 <select name="Country"
            >

                <option value="India">India</option>
                <option value="Canada">Canada</option>
                <option value="Japan">Japan</option>
                </select>
                <br/><br/>
    <input/>
    <input type="checkbox"
     name="subscribe"/><br/><br/>
     <button>Submit</button>

        </form>
        </>
    )
}
export default About;