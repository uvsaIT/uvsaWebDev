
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
        <div className='mt-50 flex flex-col justify-center items-center text-center'>
            <h1 className='text-5xl font-bold font-["Bona_Nova_SC"] text-[#587432]'>HOW TO GET INVOLVED</h1>
            <h2 className='mt-8 text-xl lg:w-[883px]'>
                There are countless opportunities to get involved with UVSA throughout the year! 
                Whether you’re a student looking to immerse yourself in Vietnamese culture or a 
                community member looking for ways to support us, we welcome everyone to take part 
                in making an impact. 
            </h2>

            {/* Screenwide Gradient */}
            <div className="flex mt-12 min-w-screen">
                {/* Left Side */}
                <div className="relative w-[50%] h-128 flex flex-col items-center bg-gradient-to-b from-white from-30% to-amber-500/75">
                    <h3 className="mt-7 text-3xl text-slate-600 font-bold font-['Bona_Nova_SC']">Student Engagement</h3>
                    
                    {leftBoxText.map((item, index) => {
                        return (
                            <div key={index} className="mt-4 text-xl w-[611px]">
                                <p className="font-bold text-red-800">{item.bold}</p>
                                <p>{item.content}</p>
                            </div>
                        );
                    })}
                </div>

                {/* Right Side */}
                <div className="relative w-[50%] h-128 flex flex-col items-center bg-gradient-to-b from-amber-500/75 to-70% to-white">
                    <h3 className="mt-7 text-3xl text-slate-600 font-bold font-['Bona_Nova_SC']">Donations and Sponsors</h3>

                    <p className="text-xl mt-4 w-[611px]">
                        Our work is made possible through the support of donors and sponsors 
                        who believe in our mission. Your support enables us to continue hosting 
                        meaningful events that empower youth, celebrate culture, and strengthen 
                        community connections! By partnering with UVSA, you help us create
                        impacts and ensure our events remain accessible and fulfilling for those 
                        we serve.
                    </p>
                    <p className="text-xl mt-4 text-red-800 font-bold">
                        Join us in sustaining UVSA’s mission and programs!
                    </p>

                    <button className="w-44 h-12 my-8 px-5 py-2.5 rounded-md outline-[2.61px] outline-offset-[-2.61px] outline-pink-500 flex justify-center items-center gap-3.5 text-pink-500 text-xl cursor-pointer
                                    hover:bg-pink-500 hover:text-background transition-colors duration-300">
                        Support Us!
                    </button>

                    <p className="text-xl w-[80%]">
                        To learn more about becoming a sponsor, please email us at <a 
                        className="text-pink-500 text-xl font-normal font-['Bona_Nova'] underline"
                        href="contact@uvsa.org"
                        >
                            contact@uvsa.org</a>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default GetInvolved;