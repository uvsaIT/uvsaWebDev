import React from "react";

type Props = {};

function Directory(props: Props) {
  return (
    <section className="w-[1440px] mx-auto px-[100px] py-16">
      <div className="flex justify-start gap-[192px]">
        <a
          href="#executive-board"
          className="w-[288px] h-[288px] bg-gray-300 flex items-center justify-center text-center"
        >
          <p className="w-64 text-black text-3xl font-normal font-['Inter'] leading-tight">
            Executive Board<br />Directory
          </p>
        </a>

        <a
          href="#general-staff"
          className="w-[288px] h-[288px] bg-gray-300 flex items-center justify-center text-center"
        >
          <p className="w-64 text-black text-3xl font-normal font-['Inter'] leading-tight">
            General Staff<br />Directory
          </p>
        </a>

        <a
          href="#board-of-directors"
          className="w-[288px] h-[288px] bg-gray-300 flex items-center justify-center text-center"
        >
          <p className="w-64 text-black text-3xl font-normal font-['Inter'] leading-tight">
            Board of Directors<br />Directory
          </p>
        </a>
      </div>

      <p className="w-[1026px] mx-auto mt-8 text-center text-black text-2xl font-normal font-['Inter']">
        Executive Board does blah blah blah and clicking this directs you to
        e-board section
      </p>
    </section>
  );
}

export default Directory;
