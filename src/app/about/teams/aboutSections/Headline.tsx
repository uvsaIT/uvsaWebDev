import React from "react";

type Props = {};

function Headline(props: Props) {
  return (
    <section className="w-full bg-zinc-300">
      <div className="mx-auto max-w-[1440px] h-[727px] flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-black text-6xl font-bold mb-6">Our Teams</h1>
        <p className="text-black text-2xl font-normal max-w-[1026px]">
          description of who makes up UVSA instead of contact description?
        </p>
      </div>
    </section>
  );
}

export default Headline;
