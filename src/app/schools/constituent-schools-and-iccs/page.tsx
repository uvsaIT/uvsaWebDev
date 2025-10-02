import React from 'react'

type Props = {}

function ConstituentSchools(props: Props) {
  return (
    <>
        <div className="bg-white">
            <div className="w-full h-screen bg-zinc-300 grid grid-cols-2">
                <h1 className='flex justify-start items-center text-black text-6xl font-bold px-12'>Member Schools</h1>
                <div className='flex justify-center items-center'>
                    <div className='w-150 h-100 bg-zinc-400'/>
                </div>
            </div>
            <div className="w-full h-screen text-center justify-start text-black text-6xl font-bold py-12">
                <h1>Meet Our Active Members!</h1>
            </div>
            <div className='h-50 bg-zinc-300 flex justify-center items-center'>example footer here</div>
        </div>
    </>
  )
}

export default ConstituentSchools