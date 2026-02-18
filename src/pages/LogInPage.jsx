import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PrimaryButton from '../components/PrimaryButton'
import AppwriteAccount from '../appwrite-service/AppwriteAccount'
import { Bounce, toast } from 'react-toastify'


const LogInPage = () => {
    
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    
    const navigate = useNavigate();

    const appwriteAccount = new AppwriteAccount()
    const LogInUser = async(event) => {
        try {
            event.preventDefault();
            const LogInData = {
                email,
                password
            }

            const logInResponse = await appwriteAccount.LogInWithEmailAndPassword(LogInData);
            console.log(logInResponse);
            
                navigate("/")
            
        } catch (error) {
          //  console.error(error);
          toast('user already exists', {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            transition: Bounce,

            });
        }finally{
            console.log("finally")
        }
    }
    return(
        <div className='h-screen w-screen bg-red-300 flex items-center justify-center'>
            <form className='bg-white p-15 rounded-2x1 border-2 border-amber-300 flex flex-col gap-3' onSubmit={LogInUser} >
                
                <input onChange={(event) => setEmail(event.target.value)} value={email} required placeholder="Enter your email.." type="email"/>
                <input onChange={(event) => setPassword(event.target.value)} value={password} required placeholder="Enter your pasword.." type="password"/>
                
                <PrimaryButton type="submit">
                    Login
                </PrimaryButton>

            </form>

        </div>
    )
}
export default LogInPage;
