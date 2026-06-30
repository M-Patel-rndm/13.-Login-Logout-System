import {useContext} from 'react';
import {useNavigate} from 'react-router-dom';
import {AuthContext} from '../context/AuthContext';
export default function Login(){
 const {login}=useContext(AuthContext);
 const nav=useNavigate();
 return <div><h2>Login</h2>
 <p>API: {import.meta.env.VITE_AUTH_API}</p>
 <button onClick={()=>{login();nav('/dashboard')}}>Login</button></div>;
}