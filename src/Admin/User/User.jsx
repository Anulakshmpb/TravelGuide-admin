import React, { useState } from 'react';
import "./User.css";
import {db} from "../../Config/Config"
import { addDoc, collection } from 'firebase/firestore';
import TablePagination from '@mui/material/TablePagination';
export default function User() {
  const [userName, setuserName] = useState('');
    const [email, setemail] = useState('');
    const [address, setaddress] = useState('');
    const [role, setrole] = useState('');
    const [lastlogin, setlastlogin] = useState('');

      const handleaccount = async(e) => {
        e.preventDefault();
        const ref=collection(db,"users");
        try{
          await addDoc(ref,{
                    name: userName,
                    email:email,
                    address: address,
                    role: role,
                    lastlogin:lastlogin
                    });
                    alert("user added successfuly");
                    } catch(error){
                    console.log(error)
                    }
       
        setuserName('');
        setemail('');
        setaddress('');
        setrole('');
        setlastlogin('');
      };

  return (
        <div className="admin-container">
    <div class="table-container">

            <div class="table-header">
                <h2>User Management</h2>
            </div>
            <div class="search-bar">
                <input type="text" class="search-input" placeholder="Search users by name, email, or ID..."/>
                <button class="filter-btn">Filter & Sort</button>
            </div>
          
             <table class="user-table">
                <thead>
                    <tr>
                        
                        <th>User</th>
                        <th>Email</th>
                        <th>Address</th>
                        <th>Role</th>
                        <th>Last Login</th>
                        <th>Actions</th>
                    </tr>
                    <tr>
                      <td>Anu</td>
                      <td>anu@gmail.com</td>
                      <td>wayanad,kerala</td>
                      <td>User</td>
                      <td></td>
                      <td>
                        <div class="action-buttons">
                            <button class="btn btn-view">View</button>
                            <button class="btn btn-edit">Edit</button>
                            <button class="btn btn-delete">Delete</button>
                        </div>
                    </td>
                    </tr>
                </thead>
                <tbody id="users-table-body">
                  
                </tbody>
                 </table>
            <div class="pagination">
                <div class="pagination-info" id="pagination-info">
                    Showing 1-6 of 50 users
                </div>
                
                <div class="pagination-controls">
                    <button class="pagination-btn" id="prev-btn" disabled>
                        ← Previous
                    </button>
                    
                    <div class="pagination-page-select">
                        <select class="rows-per-page" id="rows-per-page">
                            <option value="6">6 per page</option>
                            <option value="10">10 per page</option>
                            <option value="20">20 per page</option>
                            <option value="50">50 per page</option>
                        </select>
                    </div>
                    <div class="pagination-pages" id="pagination-pages">
                        
                    </div>
                    
                    <button class="pagination-btn" id="next-btn">
                        Next →
                    </button>
                </div>
            </div>
        </div>
    </div>



  )
}

