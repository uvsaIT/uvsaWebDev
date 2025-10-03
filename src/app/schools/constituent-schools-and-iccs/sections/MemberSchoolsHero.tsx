import React from 'react'

type Props = {}

function MemberSchoolsHero(props: Props) {
return (
    <>
        <div className="w-full h-screen bg-zinc-300 grid grid-cols-2">
            <h1 className='flex justify-start items-center text-black text-6xl font-bold px-12'>Member Schools</h1>
            <div className='flex justify-center items-center'>
                <div className='w-150 h-100 bg-zinc-400'/>
            </div>
        </div>
    </>
)
}

export default MemberSchoolsHero