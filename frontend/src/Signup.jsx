import {useState} from 'react'
import {Link} from 'react-router-dom';

function Signup() {
  const [username, setUsername] =useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message , setMessage] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    try{ 
       const response = await fetch ('http://localhost:8007/user/signup', {
           method: 'post',
            headers: { 'Content-Type': 'application/json' },
            body:JSON.stringify({email,password}) ,

           
       });
        const data = await response.json()
            setMessage(data.messsage)
    } catch(error){
     console.log(error)
     setMessage('Could not reach the server')
    }
  }

  return(
   <div>
    <h1>Sign Up</h1>

    <form>
        <input type="text" placeholder='Enter A preferred Username' required/>
        <input type="text" placeholder='Enter your Email'required/>
        <input type="password" placeholder='Enter your password' required/>
        
        <button>Create Account</button>
    </form>
    <p>{message}</p>
     <p>Have an account already? <Link to="/login">Log In</Link></p>
      
   </div>



  )
}

export default Signup;