import React from 'react'

type Props = {}

const ActiveMembersCard = (props: Props) => {
  return (
    <>  
        <div className='flex flex-col items-center'>
            <div className="w-80 h-80 bg-zinc-300"/>
            <h1 className='text-3xl font-bold mt-8'>School</h1>
            <div className="w-72 text-center justify-start text-black text-2xl font-normal">
                Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor.
            </div>
            <div className="w-36 h-10 bg-zinc-300 mt-8"/>
        </div>
    </>
  )
}

export default ActiveMembersCard