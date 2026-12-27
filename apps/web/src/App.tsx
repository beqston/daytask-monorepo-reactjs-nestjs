import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import GreetingPage from './pages/greeting-page'
import LoginLayout from './layout/login-layout'
import SignUp from './pages/sign-up'
import SignIn from './pages/sign-in'
import ProtectedLayout from './layout/protected-layout'
import Layout from './layout/layout'
import NotFound from './pages/not-found'
import Home from './pages/home'
import Messages from './pages/messages'
import MessageGroups from './pages/messages-groups'
import ChatPage from './pages/chat'
import TaskDetailsPage from './pages/tassk-details'
import Calendar from './pages/calendar'
import CreateTask from './pages/create-task'
import Notification from './pages/notification'
import Profile from './pages/profile'
import AllCompletedTasks from './pages/all-completed-tasks'
import AllPendingTasks from './pages/all-pending-tasks'
import ResetPassword from './pages/reset-password'
import ForgotPassword from './pages/forgot-password'

function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        {/*unprotected routes greeting, login and register routes */}
        <Route element={<LoginLayout />}>
          <Route path='/' element={<GreetingPage/>}/>
          <Route path='/sign-up' element={<SignUp/>}/>
          <Route path='/sign-in' element={<SignIn/>}/>
          <Route path='/reset-password' element={<ResetPassword/>}/>
          <Route path='/forgot-password' element={<ForgotPassword/>}/>
        </Route>

        <Route element={<ProtectedLayout />}>
          <Route path='/home' element={<Home />} />
          <Route path='/create-task' element={<CreateTask />} />
          <Route path='/messages' element={<Messages />} />
          <Route path='/messages/:id' element={<ChatPage />} />
          <Route path='/message-groups' element={<MessageGroups />} />
          <Route path='/task-details/:id' element={<TaskDetailsPage />} />
          <Route path='/calendar' element={<Calendar />} />
          <Route path='/notification' element={<Notification />} />
          <Route path='/profile' element={<Profile />} />
          <Route path='/all-completed-tasks' element={<AllCompletedTasks />} />
          <Route path='/all-pending-tasks' element={<AllPendingTasks />} />
        </Route>
      </Route>
      
      <Route path='*' element={<NotFound/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
