import React from 'react'
import ActiveMembersCard from '@/components/ActiveMembersCard'

type Props = {}

function ActiveMembers(props: Props) {
  return (
    <>
        <div className="w-full p-12">
            <h1 className='text-6xl text-center text-black font-bold my-5'>Meet Our Active Members!</h1>
            <div className="text-center justify-center text-black text-2xl font-normal mx-36">Active members are organizations who have Inter-Collegiate Council Representatives with voting rights on the Council. Each member organization receives 1 vote on the Council regardless of the number of representatives assigned by the member organization. An active member with probation status is permitted to participate but not vote. Probation status is generally assigned to a new member and then upgraded to active member with a simple majority vote by current Council representatives.</div>
            <div className='flex justify-center'>
                <div className='flex flex-wrap gap-x-36 gap-y-12 my-12 overflow-x-auto justify-center'>
                    <ActiveMembersCard/>
                    <ActiveMembersCard/>
                    <ActiveMembersCard/>
                    <ActiveMembersCard/>
                    <ActiveMembersCard/>
                    <ActiveMembersCard/>
                    <ActiveMembersCard/>
                </div>
            </div>
        </div>
    </>
  )
}

export default ActiveMembers