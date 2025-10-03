import React from 'react'
import MemberSchoolsHero from './sections/MemberSchoolsHero'
import ActiveMembers from './sections/ActiveMembers'
import MeetOurICCs from './sections/MeetOurICCs'

type Props = {}

function ConstituentSchools(props: Props) {
  return (
    <div className="bg-white">
        <MemberSchoolsHero/>
        <ActiveMembers/>
        <MeetOurICCs/>
    </div>
  )
}

export default ConstituentSchools