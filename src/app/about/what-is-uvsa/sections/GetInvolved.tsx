
function GetInvolved() {
    const leftBoxText = [
        { 
            bold: 'Join a Constituent School',
            content: 'Connect with your campus’ VSA to participate in their internal programs. Each school has something unique to offer!'
        },
        {
            bold: 'Volunteer with UVSA',
            content: 'From Tet Festival to Project LEAD Camp, we welcome all volunteers to join our opportunities for advocacy!'
        },
        {
            bold: 'UVSA Cabinet Staff',
            content: 'Looking for student leadership opportunities? Our staff has many positions to offer for all career pathways!'
        },
        {
            bold: 'Get in Touch',
            content: 'Not sure where to start? Contact us and we’ll talk with you more about how you can get involved!'
        }
    ];

    return(
        <div className='py-48 text-black flex flex-col justify-center items-center text-center'>
            <h1 className='text-5xl font-bold'>HOW TO GET INVOLVED</h1>
            <h2 className='pt-8 text-2xl lg:w-5xl'>
                There are countless opportunities to get involved with UVSA throughout the year! 
                Whether you’re a student looking to immerse yourself in Vietnamese culture or a 
                community member looking for ways to support us, we welcome everyone to take part 
                in making an impact. 
            </h2>

            {/* Screenwide gradient elements */}
            <div className="flex pt-8 min-w-screen">
                <div className="relative w-[50%] h-128 flex flex-col items-center bg-gradient-to-b from-white from-30% to-amber-500/75">
                    <h3 className="pt-8 text-4xl text-slate-600 font-bold">Student Engagement</h3>

                    {leftBoxText.map((item, index) => {
                        return (
                            <div key={index} className="pt-8 text-2xl w-[80%]">
                                <p className="font-bold">{item.bold}</p>
                                <p>{item.content}</p>
                            </div>
                        );
                    })}
                </div>
                <div className="relative w-[50%] h-128 bg-gradient-to-b from-amber-500/75 to-70% to-white">
                
                </div>
            </div>
        </div>
    )
}

export default GetInvolved;