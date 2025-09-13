import { useState } from 'react'
import Input from './components/input'
import Api from  './Hooks/myApi'


function App() {

  let [amount,setAmount]=useState();
  let [curr,setCurr]=useState('usd');
  let [conCurr,setConCurr]=useState('inr');
  let [conAmount,setConAmount]=useState();

   let currdata=Api(curr);

   const currArr=Object.keys(currdata);
   
  const convert=()=>{
     setConAmount(amount*currdata[conCurr]);
  }

  const swap =()=>{
    setAmount(conAmount);
    setConAmount(amount);
    setCurr(conCurr);
    setConCurr(curr);
  }
  
  return (
    <>
        <div className="body h-screen w-full flex justify-center items-center">
          <div className="con m-auto size-68 w-[40%] bg-black  rounded-lg p-5  ">
              
           <form 
           className="relative"
           
            onSubmit={(e)=>{
              e.preventDefault();
              convert();
            }}
           >

            <Input
            label="From"
            amount={amount}
            convert={convert}
            changeAmount={(e)=>{
            setAmount(e) ;
            convert;
            }
            }
            curr={curr}
            changeCurr={(e)=>{
              setCurr(e);
              convert;
            }}
            currArr={currArr}
           />

           <button
           
           onClick={swap}
           className=" absolute left-50 bottom-28 border-none py-2 px-3 bg-green-500 text-white rounded-md"
           >
              Swap
           </button>
           <Input
           
           label="To"
            amount={conAmount}
            disableAmount={true}
            curr={conCurr}
            changeCurr={(e)=>{
              setConCurr(e);
             
              
            }
          }
            currArr={currArr}
           />

           <button 
           type="submit"
           onClick={()=>convert()}
           className='bg-green-400 w-[90%] mx-6 h-[40px] text-xl rounded-4xl' 
           >Convert {curr.toUpperCase()} to {conCurr.toUpperCase()}</button>
           </form>

          </div>


        </div>
    </>
  )
}

export default App
