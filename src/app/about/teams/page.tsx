import React from "react";
import Headline from "./aboutSections/Headline";
import ExecutiveBoard from "./aboutSections/ExecutiveBoard";
import Coordinators from "./aboutSections/Coordinators";
import CabinetStaffTeams from "./aboutSections/CabinetStaffTeams";
import BoardOfDirectors from "./aboutSections/BoardOfDirectors";
import OpenPositions from "./aboutSections/OpenPositions";
import Footer from "@/components/Footer";

type Props = {};

function TeamsPage(props: Props) {
  return (
    <main className="bg-white scroll-smooth">
      <div className="relative mx-auto w-[1440px]">
        <Headline />
        <ExecutiveBoard />
        <Coordinators />
        <CabinetStaffTeams />
        <BoardOfDirectors />
        <OpenPositions />
      </div>
    </main>
  );
}

export default TeamsPage;
