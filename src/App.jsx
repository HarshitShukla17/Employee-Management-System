import { useEffect, useState } from 'react'

import './index.css'
import Login from "./components/Auth/Login.jsx"
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard.jsx'
import AdminDashboard from './components/Dashboard/AdminDashboard.jsx'
import Tasklist from './components/TaskList/TaskList.jsx'


import { AuthContext } from './context/AuthProvider.jsx'
import { useContext } from 'react'







function App() {
  const [user,setUser] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null);

  const {userData} = useContext(AuthContext);
  const AuthData = userData || {};

  useEffect(()=>{

    
       let loggedUser=localStorage.getItem("loggedInUser");
       loggedUser= loggedUser ? JSON.parse(loggedUser) : null;

      if(loggedUser){
        console.log("Logged in user found in localStorage", loggedUser);
        setUser({role: loggedUser.role});
        
          setLoggedInUserData(loggedUser.data);
        
      }
      else{
        console.log("No logged in user found in localStorage");
      }
    
  },[]);

  const handleLogin=(email,password)=>{
    //match the email and password with the localStorage data
    const { employees, admin } = AuthData;
    if(!employees || !admin){
      alert("No data found in localStorage");
      return;
    }
    if(!email || !password){
      alert("Please enter email and password");
      return;
    } 
    console.log(employees,admin);
    const foundEmployee=employees.find(emp=>emp.email===email&&emp.password===password);
    if(foundEmployee){
      
      setUser({role:"employee"});
      setLoggedInUserData(foundEmployee);
      localStorage.setItem("loggedInUser", JSON.stringify({role:"employee", data: foundEmployee}));
      return;
    }
    const foundAdmin=admin.find(adm=>adm.email===email&&adm.password===password);
    if(foundAdmin){
      setUser({role:"admin"});
      setLoggedInUserData(foundAdmin);
      localStorage.setItem("loggedInUser", JSON.stringify({role:"admin",data:foundAdmin}));
      return;
    }
    alert("Invalid email or password");
  }

  return (
    <>
      {!user?<Login handleLogin={handleLogin} />:''}

      {user?.role==="employee"?<EmployeeDashboard changeUser={setUser} data={loggedInUserData} />:''}
      {user?.role==="admin"?<AdminDashboard changeUser={setUser} data={loggedInUserData} />:''}

    </>
  )
}

export default App
