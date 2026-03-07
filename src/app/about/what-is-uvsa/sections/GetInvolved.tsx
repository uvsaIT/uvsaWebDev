import Link from "next/link";

function GetInvolved() {
	const leftBoxText = [
		{
			bold: "Join a Constituent School",
			content:
				"Connect with your campus' VSA to participate in their internal programs. Each school has something unique to offer!",
		},
		{
			bold: "Volunteer with UVSA",
			content:
				"From Tet Festival to Project LEAD Camp, we welcome all volunteers to join our opportunities for advocacy!",
		},
		{
			bold: "UVSA Cabinet Staff",
			content:
				"Looking for student leadership opportunities? Our staff has many positions to offer for all career pathways!",
		},
		{
			bold: "Get in Touch",
			content:
				"Not sure where to start? Contact us and we'll talk with you more about how you can get involved!",
		},
	];

	return (
		<div id="GetInvolved" className='mt-12 md:mt-24 lg:mt-50 w-full flex flex-col justify-center items-center text-center px-4'>
			<h1 className='text-3xl sm:text-4xl md:text-5xl font-bold font-["Bona_Nova_SC"] text-[#587432]'>
				HOW TO GET INVOLVED
			</h1>
			<h2 className='mt-6 md:mt-8 text-base sm:text-lg md:text-xl lg:w-[883px]'>
				There are countless opportunities to get involved with UVSA
				throughout the year! Whether you're a student looking to immerse
				yourself in Vietnamese culture or a community member looking for
				ways to support us, we welcome everyone to take part in making
				an impact.
			</h2>

			{/* Screenwide Gradient */}
			<div className='flex flex-col lg:flex-row mt-8 md:mt-12 w-screen'>
				{/* Left Side */}
				<div className='relative w-full lg:w-[50%] h-auto flex flex-col items-center bg-gradient-to-b from-white from-30% to-amber-500/75 p-4 md:p-0'>
					<div className="lg:max-w-[90%] mb-8">
						<h3 className="mt-4 md:mt-7 text-2xl md:text-3xl text-[#364E63] font-bold font-['Bona_Nova_SC']">
							Student Engagement
						</h3>

						{leftBoxText.map((item, index) => {
							return (
								<div key={index} className='mt-4 text-base sm:text-lg md:text-xl w-full max-w-[611px] px-4 md:px-0'>
									<p className='font-bold text-[#9C0400]'>
										{item.bold}
									</p>
									<p>{item.content}</p>
								</div>
							);
						})}
					</div>
				</div>

				{/* Right Side */}
				<div className='relative w-full lg:w-[50%] h-auto flex flex-col items-center bg-gradient-to-b from-amber-500/75 to-70% to-white p-4 md:p-0'>
					<div className="lg:max-w-[90%] mb-8">
						<h3 className="mt-4 md:mt-7 text-2xl md:text-3xl text-[#364E63] font-bold font-['Bona_Nova_SC']">
							Donations and Sponsors
						</h3>

						<p className='text-base sm:text-lg md:text-xl mt-4 w-full max-w-[611px] px-4 md:px-0'>
							Our work is made possible through the support of donors
							and sponsors who believe in our mission. Your support
							enables us to continue hosting meaningful events that
							empower youth, celebrate culture, and strengthen
							community connections! By partnering with UVSA, you help
							us create impacts and ensure our events remain
							accessible and fulfilling for those we serve.
						</p>
						<p className='text-base sm:text-lg md:text-xl mt-4 text-[#9C0400] font-bold'>
							Join us in sustaining UVSA's mission and programs!
						</p>

						<Link
							className='w-36 md:w-44 h-10 md:h-12 mx-auto my-6 md:my-8 px-3 md:px-5 py-2.5 rounded-md outline-[2.61px] outline-offset-[-2.61px] outline-pink-500 flex justify-center items-center gap-3.5 text-pink-500 text-base md:text-xl cursor-pointer
										hover:bg-pink-500 hover:text-background transition-colors duration-300'
							href='/support'
						>
							Donate Today!
						</Link>

						<p className='text-base sm:text-lg md:text-xl w-full max-w-[80%] mx-auto'>
							To learn more about becoming a sponsor, please email us
							at{" "}
							<Link
								className="text-[#D75B82] text-base sm:text-lg md:text-xl font-normal font-['Bona_Nova'] underline"
								href='mailto:contact@uvsa.org'
								target='_blank'
							>
								contact@uvsa.org
							</Link>
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}

export default GetInvolved;
