
import './App.css'
import Header from './components/Header';
import Footer from './components/Footer';
import { Route, Routes } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import History from './pages/History';
import ResumeGeneratorPage from './pages/ResumeGeneratorPage';
import PageNotFound from './pages/PageNotFound';
import Form from './components/Form';

function App() {


  return (
    <>
   <Header/>
    <Routes>
      <Route path=''element={<LandingPage/>}/>
    <Route path='/history'element={<History/>}/>
    <Route path='/ResumeGeneratorPage'element={<ResumeGeneratorPage/>}/>
    <Route path='*'element={<PageNotFound/>}/>
        <Route path='/form'element={<Form/>}/>
    </Routes>
    
   <Footer/>



    </>
  )
}

export default App
