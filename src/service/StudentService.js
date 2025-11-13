import axios from "axios"

const REST_API_BASE_URL = "http://localhost:8080/api/students";

export const listStudents = () =>
    axios.get(REST_API_BASE_URL.concat("/getAll"));

export const createStudent = (student) =>
    axios.post(REST_API_BASE_URL.concat("/create"),student);

export const getStudent = (studentId) => 
    axios.get(REST_API_BASE_URL + '/get/'+ studentId)

export const updateStudent = (studentId,student) =>
    axios.put(REST_API_BASE_URL+ '/update/'+studentId,student)
   

export const removeStudent = (studentId) =>
    axios.delete(REST_API_BASE_URL+"/delete/"+studentId)