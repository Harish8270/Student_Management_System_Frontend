import './App.css'
import FooterComponent from './component/FooterComponent'
import HeaderComponent from './component/HeaderComponent'
import ListStudentComponent from './component/ListStudentComponent'
import {BrowserRouter,Route,Routes} from 'react-router-dom'
import StudentComponent from './component/StudentComponent'
import StudentDetailComponent from './component/StudentDetailComponent'

function App() {

  return (
    <>
      <BrowserRouter>
        <HeaderComponent/>
          <Routes>
            <Route path='/' element= {<ListStudentComponent/>}></Route>
            <Route path='/getAll' element={<ListStudentComponent/>}></Route>

            <Route path='/add-student' element={<StudentComponent/>}></Route>

            <Route path='/update/:id' element={<StudentComponent/>}></Route>

            <Route path='/delete/:id' element={<StudentComponent/>}></Route>

            <Route path='/get/:id' element={<StudentDetailComponent/>}></Route>
          </Routes>
        <FooterComponent/>
      </BrowserRouter>
    </>
  )
}

export default App
