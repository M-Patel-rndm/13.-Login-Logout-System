import {useContext} from 'react';
import {useNavigate} from 'react-router-dom';
import {AuthContext} from '../context/AuthContext';
export default function Dashboard(){
 const {logout}=useContext(AuthContext);
 const nav=useNavigate();
 return <div><h2>Dashboard</h2><button onClick={()=>{logout();nav('/login')}}>Logout</button></div>;
}