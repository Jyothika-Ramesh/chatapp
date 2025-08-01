import { getDatabase, push, ref, set, onChildAdded } from "firebase/database";
import { useEffect, useState } from 'react'
import './App.css'


function App() {
  const [name, setName] = useState(''); // name: stores username entered
  const [chats, setChats] = useState([]) // chats: stores list of chat messages
const [msg, setMsg] = useState(''); // msg: stores current msg being typed


const db = getDatabase(); //db -->reference to the Firebase Realtime Database.
const chatListRef = ref(db, 'chats'); //chatListRef -->refence to 'chats' node in the firebase Database where chat messages are being stored


//adding new messages to chats array using setChats
useEffect(() => {
  onChildAdded(chatListRef, (data) => {
    setChats(chats => {
      if (chats.some(chat => chat.key === data.key)) return chats;
      return [...chats, { key: data.key, ...data.val() }]; //It checks for duplicates using data.key
    });     
  });
}, []);



const sendChat = ()=>{
// Create a new post reference with an auto-generated id

const chatRef = push(chatListRef);      //creates a unique child node
set(chatRef, {
    name, message:msg
});                                     //writes an object containing the user name and the typed msg

  setMsg('')                            //Clears the input after sending.
}


  return (
    <div className="app">
      {name? null:<div>
        <input type='text' placeholder='Enter user name' onBlur={e=>setName(e.target.value)}/>
      </div>}
      {name?<div className="username">
        <h5 >{name}</h5>
        <div className='chat-container'>
          {chats.map((c,i)=><div key={i} className={`container ${c.name===name? 'me':''}`}>
          <p className="profile">
            {c.name===name?<span>you</span>:<span>{c.name.charAt(0)}</span>}
          </p>
          <p className='chatbox'>
            <span >{c.message}</span>
          </p>
          </div>)}
        </div>
        <div className='btm'>
          <input type='text' onInput={e=>setMsg(e.target.value)} placeholder='type your message' value={msg}/>
          <button type="button" className="btn btn-success" onClick={e=>sendChat()}><span className="material-symbols-outlined">send</span></button>
        </div> 
      </div>: null}
    </div>
  )
}

export default App