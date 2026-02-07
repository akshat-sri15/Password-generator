import { useCallback, useState,useEffect,useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [len, setLength] = useState(8);
  const [num, setnum] = useState(false);
  const [char, setchar] = useState(false);
  const [pass, setpass] = useState('');
  const passref=useRef(null);
  const gen_pass=useCallback(()=>{
    let p="";
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if(num){
      str+="0123456789";
    }
    if(char){
      str+="!@#$%^&*"
    }
    for(let i=0;i<len;i++){
      let ran=Math.floor(Math.random()*str.length);
      p+=str[ran];
    }
    setpass(p);
  },[len,num,char])
  function copyText(){
    window.navigator.clipboard.writeText(pass);
    passref.current.select()
  }
  useEffect(()=>{
    gen_pass();
  },[len,char,num])
  return (
    <>
      {/* Full screen gray background */}
      <div className="min-h-screen bg-gray-600 flex items-center justify-center">
        <div className="w-full max-w-md shadow-md rounded-lg px-4 py-3 bg-gray-200 text-black">
          <h1 className="text-2xl font-bold text-center py-2 text-black">
            Password Generator
          </h1>
          <div className="flex shadow rounded-lg overflow-hidden mb-4">
            <input
              className="outline-none w-full py-2 px-3 text-black"
              type="text"
              value={pass}
              readOnly
              placeholder="Password"
              ref={passref}
            />
            <button onClick={copyText} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 font-semibold">
              Copy
            </button>
          </div>
          <div className='flex items-center gap-x-1'>
            <input
            type="range"
            min={6}
            max={100}
            value={len}
            className='cursor-pointer'
            onChange={(e)=>setLength(e.target.value)}
            name=""
            id=""
            >
            </input>
            <label className='text-orange-700' htmlFor="length">length:{len}</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input
            type="checkbox"
            defaultChecked={num}
            onChange={()=>{
              setnum((prev)=>!(prev))
            }}
            name=""
            id=""
            >
            </input>
            <label>Numbers</label>
            <div className='flex items-center gap-x-1'>
            <input
            type="checkbox"
            defaultChecked={char}
            onChange={()=>{
              setchar((prev)=>!(prev))
            }}
            name=""
            id=""
            >
            </input>
            <label>characters</label>
          </div>
          </div>
          
        </div>
      </div>
    </>
  );
}

export default App
