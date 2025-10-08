import React from 'react'

type Props = {}

function MemberSchoolsHero(props: Props) {
return (
    <>
        <div className="w-full h-screen bg-zinc-300 grid grid-cols-2">
            <div className='flex justify-center flex-col'>
                <h1 className='mx-12 text-6xl font-bold m-6'>Member Schools</h1>
                <p className='mx-12 text-2xl'>Representing the Vietnamese collegiate community from various colleges across Southern California, Vietnamese Student Associations continue to strive towards their specific missions. UVSA provides a space for these organizations to collaborate through the Inter-Collegiate Council. Each member organization assigns 1-2 representatives to assist in the coordination of inter-collegiate events. Membership into the Inter-Collegiate Council is voted upon and approved with simple majority of existing council representatives in office.</p>
            </div>
            <div className='flex justify-center items-center'>
                <div className='w-150 h-100 bg-zinc-400'/>
            </div>
        </div>
    </>
)
}

export default MemberSchoolsHero