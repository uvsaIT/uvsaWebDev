import React from "react";
import Headline from "./aboutSections/Headline";
import ExecutiveBoard from "./aboutSections/ExecutiveBoard";
import Coordinators from "./aboutSections/Coordinators";
import CabinetStaffTeams from "./aboutSections/CabinetStaffTeams";
import BoardOfDirectors from "./aboutSections/BoardOfDirectors";
import OpenPositions from "./aboutSections/OpenPositions";
import Footer from "@/components/Footer";

function TeamsPage() {
  return (
    <main className="bg-[#FFF9F3] scroll-smooth pb-30">
      <div className="relative">
        <div><Headline /></div>
        <div className="py-12"><ExecutiveBoard /></div>
        <div className="py-12"><Coordinators /></div>
        <div className="py-12"><CabinetStaffTeams /></div>
        <div className="py-12"><BoardOfDirectors /></div>
        <div className="py-12"><OpenPositions /></div>
      </div>
    </main>
  );
}

export default TeamsPage;
