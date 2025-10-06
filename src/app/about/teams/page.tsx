import React from "react";
import Headline from "./aboutSections/Headline";
import Directory from "./aboutSections/Directory";
import ExecutiveBoard from "./aboutSections/ExecutiveBoard";
import GeneralStaff from "./aboutSections/GeneralStaff";
import BoardOfDirectors from "./aboutSections/BoardOfDirectors";

type Props = {};

function TeamsPage(props: Props) {
  return (
    <main className="bg-white scroll-smooth">
      <Headline />
      <Directory />
      <ExecutiveBoard />
      <GeneralStaff />
      <BoardOfDirectors />
    </main>
  );
}

export default TeamsPage;
