
import { useState } from 'react';
import './App.css';
import { Login } from './components/login/Login';
import TodoList from './components/todoList/TodoList';

function App() {
  const [isLogin,setIsLogin]= useState(false);
  return (
    <main className='min-h-screen flex items-center justify-center bg-zinc-900 dark:bg-white'>
      {isLogin ? (
          <TodoList/>
      ):(
        <Login onLoginSucess={()=>{setIsLogin(true)}}/>
      )
    }
  
    </main>
  )
}

export default App
