import React from 'react'

const input = ({
label,
amount,
changeAmount,
curr='usd',
changeCurr,
currArr = [],
disableAmount,


}
) => {
  return (
    <div className='m-4'>
        <div className="div  w-full p-2 px-6 flex h-18 bg-white rounded-md ">
            <div className="left w-1/2 flex flex-col justify-between">
                 <label className=" text-gray-400">{label}</label>

                <input
                
                type='number'
                 placeholder='Amount'
                  value={amount}
                  onChange={(e)=>changeAmount && changeAmount(Number(e.target.value))
                      
                     
                  }
                  disabled={disableAmount}
                />
            </div>
             <div className="right flex flex-col w-1/2 items-end justify-between ">
                 <p>Currency Type</p>
                
                 <select
                   className="outline-0 bg-gray-200 w-25 "
                   value={curr}
                   onChange={(e)=>{changeCurr(e.target.value)}}
                   
                 >
                  {currArr.map((e) => (
                     <option key={e} value={e}>{e}</option>
                ))}
      
             
                 </select>
             </div>
        </div>
    </div>
  )
}

export default input
