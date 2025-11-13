import React, { useState,useEffect } from 'react'
import { useParams} from 'react-router-dom'
import { getStudent } from '../service/StudentService';

const StudentDetailComponent = () => {

    const [idNumber,setIdNumber] = useState('');
    const [firstName,setFirstName] = useState('');
    const [lastName,setLastName] = useState('');
    const [departmentName,setDepartmentName] = useState('');
    const [dateOfBirth,setDateOfBirth] = useState('');
    const [age,setAge] = useState('');
    const [email,setEmail] = useState('');
    const [address,setAddress] = useState('');
    const [district,setDistrict] = useState('');
    const [stateName,setStateName] = useState('');
    const [mobileNumber,setMobileNumber] = useState('');

    const {id} =useParams();
    
    useEffect(()=>{
            if(id){
                getStudent(id).then((response) =>{
                    setIdNumber(response.data.id)
                    setFirstName(response.data.firstName)
                    setLastName(response.data.lastName)
                    setDepartmentName(response.data.departmentName)
                    setDateOfBirth(response.data.dateOfBirth)
                    setAge(response.data.age)
                    setEmail(response.data.email)
                    setAddress(response.data.address)
                    setDistrict(response.data.district)
                    setStateName(response.data.stateName)
                    setMobileNumber(response.data.mobileNumber)
                }).catch(error => console.error(error))
            }
        },[id])

  return (
    <div className='container-1'>    
        <div className='card'>
            <h2 className='text-center'>Student Detail</h2>
            <h5>Student Id Number : <span>{idNumber}</span></h5>
            <h5>Student First Name : <span>{firstName}</span></h5>
            <h5>Student Last Name : <span>{lastName}</span></h5>
            <h5>Student Department Name : <span>{departmentName}</span></h5>
            <h5>Student Date Of Birth : <span>{dateOfBirth}</span></h5>
            <h5>Student Age : <span>{age}</span></h5>
            <h5>Student Email Id : <span>{email}</span></h5>
            <h5>Student Address : <span>{address}</span></h5>
            <h5>Student District : <span>{district}</span></h5>
            <h5>Student State : <span>{stateName}</span></h5>
            <h5>Student Mobile Number : <span>{mobileNumber}</span></h5>

        </div>

    </div>
  )
}

export default StudentDetailComponent