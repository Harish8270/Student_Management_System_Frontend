import React,{useEffect, useState} from 'react'
import { getStudent, listStudents, removeStudent } from '../service/StudentService'
import { useNavigate } from "react-router-dom";

const ListStudentComponent = () => {

  const [students,setStudents] = useState([])

  const navigator = useNavigate();

  useEffect(()=>{
    getAllStudents()
  },[])

  function getAllStudents() {
    listStudents().then(
      response =>{
        setStudents(response.data);
      }
    ).catch(error => {
      console.error(error);
      
    })
  }

  function addNewStudent() {
    navigator('/add-student')
  }

  function updateStudent(id) {
    navigator(`/update/${id}`)
  }

  function deleteStudent(id) {
    console.log(id)
    removeStudent(id).then(response =>{
      getAllStudents()
    }).catch(error => console.error(error))

  }

  function getDetail(id) {
    console.log(id)
    navigator(`/get/${id}`)
  }

  return (
    <div className='container'>
      <h2 className='text-center'>List Of Students</h2>
      <button className='btn btn-primary mb-2' onClick={addNewStudent}>Add Student</button>
      <table className='table table-striped table-bordered'>
        <thead>
          <tr>
            <th>Student Id</th>
            <th>Student First Name</th>
            <th>Student Last Name</th>
            <th>Student Department Name</th>
            <th>Student Email Id</th>
            <th>Update Action</th>
            <th>Delete Action</th>
            <th>Detail Of Student</th>
          </tr>
        </thead>
        <tbody>
          {
            students.map(student => 
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.firstName}</td>
                <td>{student.lastName}</td>
                <td>{student.departmentName}</td>
                <td>{student.email}</td>
                <td>
                  <button className='btn btn-info' onClick = { () => updateStudent(student.id)}>Update</button>
                </td>
                <td>
                  <button className='btn btn-danger' onClick={()=> deleteStudent(student.id)}>Delete</button>
                </td>
                <td><button className='btn btn-warning' onClick={()=> getDetail(student.id)}>Detail</button></td>
              </tr>)
          }

          <tr>

          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default ListStudentComponent