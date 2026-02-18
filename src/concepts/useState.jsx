import {useState} from 'react';
import PrimaryButton from "./PrimaryButton"

const UseState = ()=> {
    const getFullName =(firstName, lastName) => {
        return `${firstName} ${lastName}`;
    }

    const [username, setUsername] = useState(() =>getFullName("shravani", "gattu"))
    console.log("username:", username);

    function attachLastName(lastName){
        setUsername(`${username} ${lastName}`);
    }

    return(
        <div>
            <h1>UseState class</h1>
            <hr/>
            <h2>{username}</h2>
            <PrimaryButton name="shravani" onClick={() => attachLastName("gattu")}>
                Attach Lastname
            </PrimaryButton>
            

        </div>
    )
}

export default UseState