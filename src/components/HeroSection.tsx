import heroPortrait from "../assets/hero-portrait.png";

export function HeroSection() {
  return (
    <section className="mt-8 flex flex-col gap-8 overflow-hidden md:mt-12 md:flex-row md:gap-4 lg:gap-8">
      <div className="md:w-[21rem] md:flex-none md:self-center md:pb-10 lg:w-[30rem] xl:w-[36rem]">
        <p className="font-label text-sm font-medium tracking-widest text-pink uppercase">
          01 · Introduction
        </p>
        <h1 className="mt-4 font-body text-5xl leading-[1.1] font-bold tracking-tight md:text-6xl lg:text-7xl xl:text-8xl">
          Building things for the{" "}
          <span className="inline-block rounded-sm bg-pink px-3 font-accent font-normal italic tracking-normal">
            web.
          </span>
        </h1>
        <p className="mt-6 max-w-md font-body text-lg">
          I'm a software engineer who enjoys turning ideas into functional,
          user-friendly applications.
        </p>
      </div>
      <div className="relative mx-auto w-full max-w-[18rem] self-end sm:max-w-[22rem] md:mx-0 md:flex-none lg:max-w-[28rem] xl:max-w-[34rem]">
        <div
          aria-hidden="true"
          className="absolute right-1/2 bottom-0 aspect-square w-[110%] translate-x-1/2 translate-y-1/2 rounded-full border-[2.5rem] border-pink md:right-0 md:w-[118%] md:translate-x-[30%] md:border-[3.5rem] xl:border-[4.5rem]"
        />
        <img
          src={heroPortrait}
          alt="Portrait of Carole"
          width={900}
          height={835}
          className="relative w-full"
        />
      </div>
    </section>
  );
}
