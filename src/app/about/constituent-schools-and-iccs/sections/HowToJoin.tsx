import React from "react";

function HowToJoin() {
    return (
        <div className="max-w-4xl mx-auto px-4 pt-8 pb-16">
            <div className="text-center text-lime-700 text-4xl font-bold font-['Bona_Nova_SC'] mb-6">
                HOW TO JOIN AS A MEMBER SCHOOL
            </div>
            <div className="text-center leading-relaxed">
                <span className="text-zinc-900 text-xl font-normal font-['Bona_Nova']">
                    Looking to join UVSA as a member school?! We&apos;re always looking for potential
                    partnerships to grow our mission in serving the schools that make up our community.
                    Becoming an official constituent school of the Union is a process primarily overseen
                    by the IVP, IRC, and Inter-Collegiate Council (ICC). Before a formal vote takes place,
                    prospective schools enter a minimum two-year observation period, during which they&apos;re
                    observed as part of the union and supported as they grow.
                    <br/><br/>
                    At UVSA, we believe in mutual respect and shared purpose. We&apos;re looking for VSA
                    organizations eager to grow, collaborate, and contribute back to our community. In return,
                    member schools are granted a variety of benefits such as a complimentary booth at our
                    annual Tết Festival, funding for ICC events, and direct access to a supportive network
                    for school external/internal events!
                    <br/><br/>
                    For more information on how to get started, please contact{" "}
                </span>
                <span className="text-pink-500 text-lg font-normal font-['Bona_Nova'] underline">
                    ivp@uvsa.org
                </span>
                <span className="text-zinc-900 text-lg font-normal font-['Bona_Nova']">
                    {" "}with any questions!
                </span>
            </div>

            <div className="text-left leading-relaxed mt-8">
                <div className="text-center text-slate-600 text-3xl font-bold font-['Bona_Nova_SC'] mb-6">
                    APPLICATION AND OBSERVATION PROCESS
                </div>

                <div className="flex flex-col gap-16">
                    <div className="flex gap-4 items-start">
                        <div className="text-red-800 text-4xl font-bold font-['Bona_Nova_SC']">01 |</div>
                        <div className="flex-1 text-zinc-900 text-xl font-normal font-['Bona_Nova']">
                            Application may be submitted via email to eboard@uvsa.org, briefly explaining an intent to join.
                        </div>
                    </div>

                    <div className="flex gap-4 items-start">
                        <div className="text-red-800 text-4xl font-bold font-['Bona_Nova_SC']">02 |</div>
                        <div className="flex-1 text-zinc-900 text-xl font-normal font-['Bona_Nova']">
                            Interviews will be conducted via Internal Vice President and Internal Relations Coordinator.
                        </div>
                    </div>

                    <div className="flex gap-4 items-start">
                        <div className="text-red-800 text-4xl font-bold font-['Bona_Nova_SC']">03 |</div>
                        <div className="flex-1 text-zinc-900 text-xl font-normal font-['Bona_Nova']">
                            Prospective Schools whose application is approved enter an observation period.
                        </div>
                    </div>

                    <div className="flex gap-4 items-start">
                        <div className="text-red-800 text-4xl font-bold font-['Bona_Nova_SC']">04 |</div>
                        <div className="flex-1 text-zinc-900 text-xl font-normal font-['Bona_Nova']">
                            During the observation period, Prospective Schools must demonstrate their support for UVSA SoCal and affiliates by meeting a series of expectations
                            <a href="https://docs.google.com/document/d/17D3PmFnGOXU4Ufjh1-JbrNFwminwXlk0T2YlgynhT3c/edit?tab=t.0" className="text-pink-500 "> (see details here)</a>.
                        </div>
                    </div>

                    <div className="flex gap-4 items-start">
                        <div className="text-red-800 text-4xl font-bold font-['Bona_Nova_SC']">05 |</div>
                        <div className="flex-1 text-zinc-900 text-xl font-normal font-['Bona_Nova']">
                        Post observation period, Prospective Schools who have exceeded all expectations will submit a summary of involvement to the Internal Vice-President and Internal Relations Coordinator along with a formal presentation for the ICC.
                        </div>
                    </div>

                    <div className="flex gap-4 items-start">
                        <div className="text-red-800 text-4xl font-bold font-['Bona_Nova_SC']">06 |</div>
                        <div className="flex-1 text-zinc-900 text-xl font-normal font-['Bona_Nova']">
                        ICC Representatives from the Constituent Schools will anonymously vote on whether or not to accept the Prospective School into the Union.
                        </div>
                    </div>
                </div>
            </div>    
        </div>
  );
};





export default HowToJoin;