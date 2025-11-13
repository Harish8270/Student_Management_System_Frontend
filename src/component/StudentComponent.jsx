import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { createStudent, getStudent, updateStudent } from '../service/StudentService';
import { useNavigate, useParams } from 'react-router-dom';

const StudentComponent = () => {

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

    const {id} = useParams();

    const [errors,setErrors] = useState({
        firstName: '',
        lastName : '',
        departmentName:'',
        dateOfBirth : '',
        age : '',
        email : '',
        address :'',
        district : '',
        stateName:'',
        mobileNumber:''
    })

    const navigator = useNavigate()

    useEffect(()=>{
        if(id){
            getStudent(id).then((response) =>{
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

    function saveOrUpdateStudent(e) {
        e.preventDefault();

        if(validateForm()){

            const student = {firstName,lastName,departmentName,dateOfBirth,age,email,address,district,stateName,mobileNumber}
            console.log(student)

            if(id){
                updateStudent(id,student).then(response=>{
                    console.log(student)
                    navigator('/getAll')
                }).catch(error => console.error(error))
            }else{
                createStudent(student).then(response =>{
                console.log(response.data)
                navigator('/getAll')
                }).catch(error =>console.error(error))
            }

            
        }
    }

    function validateForm(){
        let valid = true;

        const errorsCopy = {... errors}

        if(firstName.trim()){
            errorsCopy.firstName='';
        }else{
            errorsCopy.firstName='First name is required';
            valid = false;
        }

        if(lastName.trim()){
            errorsCopy.firstName='';
        }else{
            errorsCopy.lastName='Last name is required';
            valid = false;
        }

        if(departmentName.trim()){
            errorsCopy.departmentName='';
        }else{
            errorsCopy.departmentName='Department name is required';
            valid = false;
        }

        if(dateOfBirth.trim()){
            errorsCopy.dateOfBirth='';
        }else{
            errorsCopy.dateOfBirth='Date of birth is required';
            valid = false;
        }

        if(age){
            errorsCopy.age='';
        }else{
            errorsCopy.age='Age is required';
            valid = false;
        }

        if(email.trim()){
            errorsCopy.email='';
        }else{
            errorsCopy.email='Email is required';
            valid = false;
        }

        if(address.trim()){
            errorsCopy.address='';
        }else{
            errorsCopy.address='Address is required';
            valid = false;
        }

        if(district.trim()){
            errorsCopy.district='';
        }else{
            errorsCopy.district='District is required';
            valid = false;
        }

        if(stateName.trim()){
            errorsCopy.stateName='';
        }else{
            errorsCopy.stateName='State name is required';
            valid = false;
        }

        if(mobileNumber.trim()){
            errorsCopy.mobileNumber='';
        }else{
            errorsCopy.mobileNumber='Mobile number is required';
            valid = false;
        }

        setErrors(errorsCopy)

        return valid;
    }

    function pageTitle() {
        if(id){
            return <h2 className='text-center'>Update Student</h2>
        }else{
            return <h2 className='text-center'>Add Student</h2>
        }
    }

  return (
    <div className='container'>
        <br /> <br />
        <div className='row'>
            <div className="card col-md-6 offset-md-3 offset-md-3">
                {
                    pageTitle()
                }
                <div className="card-body">
                    <form>
                        <div className="form-group mb-2">
                            <label className='form-label'>Student First Name:</label>
                            <input type='text' placeholder='Enter Student First Name' name='firstName' value={firstName} className={`form-control ${errors.firstName ? 'is-invalid' : ''}`} onChange={(e) => setFirstName(e.target.value)}></input>
                            {errors.firstName && <div className='invalid-feedback'>{errors.firstName}</div>}
                        </div>

                        <div className="form-group mb-2">
                            <label className='form-label'>Student Last Name:</label>
                            <input type='text' placeholder='Enter Student Last Name' name='lastName' value={lastName} className={`form-control ${errors.lastName ? 'is-invalid' : ''}`} onChange={(e) => setLastName(e.target.value)}></input>
                            {errors.lastName && <div className='invalid-feedback'>{errors.lastName}</div>}
                        </div>

                        <div className="form-group mb-2">
                            <label className='form-label'>Student Department Name:</label>
                            <input type='text' placeholder='Enter Student Department Name' name='departmentName' value={departmentName} className={`form-control ${errors.departmentName ? 'is-invalid' : ''}`} onChange={(e) => setDepartmentName(e.target.value)}></input>
                            {errors.departmentName && <div className='invalid-feedback'>{errors.departmentName}</div>}
                        </div>

                        <div className="form-group mb-2">
                            <label className='form-label'>Student Date Of Birth:</label>
                            <input type='date' placeholder='Enter Student Date Of Birth' name='dateOfBirth' value={dateOfBirth} className={`form-control ${errors.dateOfBirth ? 'is-invalid' : ''}`} onChange={(e) => setDateOfBirth(e.target.value)}></input>
                            {errors.dateOfBirth && <div className='invalid-feedback'>{errors.dateOfBirth}</div>}
                        </div>

                        <div className="form-group mb-2">
                            <label className='form-label'>Student Age:</label>
                            <input type='number' placeholder='Enter Student Age' name='age' value={age} className={`form-control ${errors.age ? 'is-invalid' : ''}`} onChange={(e) => setAge(e.target.value)}></input>
                            {errors.age && <div className='invalid-feedback'>{errors.age}</div>}
                        </div>

                        <div className="form-group mb-2">
                            <label className='form-label'>Student Email Id:</label>
                            <input type='email' placeholder='Enter Student Email Id' name='email' value={email} className={`form-control ${errors.email ? 'is-invalid' : ''}`} onChange={(e) => setEmail(e.target.value)}></input>
                            {errors.email && <div className='invalid-feedback'>{errors.email}</div>}
                        </div>

                        <div className="form-group mb-2">
                            <label className='form-label'>Student Address:</label>
                            <input type='text' placeholder='Enter Student Address' name='address' value={address} className={`form-control ${errors.address ? 'is-invalid' : ''}`} onChange={(e) => setAddress(e.target.value)}></input>
                            {errors.address && <div className='invalid-feedback'>{errors.address}</div>}
                        </div>

                        <div className="form-group mb-2">
                            <label className='form-label'>Student District:</label>
                            <input type='text' placeholder='Enter Student District' name='district' value={district} className={`form-control ${errors.district ? 'is-invalid' : ''}`} onChange={(e) => setDistrict(e.target.value)}></input>
                            {errors.district && <div className='invalid-feedback'>{errors.district}</div>}
                        </div>

                        <div className="form-group mb-2">
                            <label className='form-label'>Student State:</label>
                            <input type='text' placeholder='Enter Student State' name='stateName' value={stateName} className={`form-control ${errors.stateName ? 'is-invalid' : ''}`} onChange={(e) => setStateName(e.target.value)}></input>
                            {errors.stateName && <div className='invalid-feedback'>{errors.stateName}</div>}
                        </div>

                        <div className="form-group mb-2">
                            <label className='form-label'>Student Mobile Number:</label>
                            <input type='text' placeholder='Enter Student Mobile Number' name='mobileNumber' value={mobileNumber} className={`form-control ${errors.mobileNumber ? 'is-invalid' : ''}`} onChange={(e) => setMobileNumber(e.target.value)}></input>
                            {errors.mobileNumber && <div className='invalid-feedback'>{errors.mobileNumber}</div>}
                        </div>

                        <button className='btn btn-success' onClick={saveOrUpdateStudent}>Submit</button>
                    </form>
                </div>
            </div>
        </div>

    </div>
  )
}

export default StudentComponent