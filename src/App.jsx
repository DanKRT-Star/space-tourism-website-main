
import { useRef, useEffect, useState } from 'react';
import NavBar from './navBar';
import Destination from './Destination';
import Crew from './crew';
import Technology from './technology';

function App() {
  const [currentSection, setCurrentSection] = useState(0);
  const sectionContainerRef = useRef(null);

  useEffect(() => {
    if (sectionContainerRef.current) {
      sectionContainerRef.current.style.translate = `0 -${currentSection * 100}vh`;
    }
  }, [currentSection]);

  useEffect(() => {
    const exploreBtn = document.getElementById('exploreBtn');
    if (exploreBtn) {
      exploreBtn.onclick = (e) => {
        e.preventDefault();
        setCurrentSection(1);
      };
    }
    return () => {
      if (exploreBtn) exploreBtn.onclick = null;
    };
  }, []);

  return (
    <>
      {/* Navigation Bar */}
      <NavBar currentSection={currentSection} setSection={setCurrentSection} />
      <div ref={sectionContainerRef} className="sections_container font-barlow-condensed text-light-blue text-base md:text-lg lg:text-xl flex flex-col items-start justify-start h-[400vh]">
        {/* Home Section */}
        <section id='home' className="home bg-home-mobile md:bg-home-tablet lg:bg-home-desktop bg-cover bg-center bg-no-repeat min-h-screen max-h-screen w-full pt-24 lg:pt-[136px]">
          <main className="h-full w-full flex flex-col items-center  text-center p-6 md:px-10 md:py-32 lg:px-0 md:overflow-y-auto md:justify-between md:gap-16 lg:flex-row lg:items-end lg:w-4/5 lg:m-auto lg:overflow-visible">
            <article className="text-center flex flex-col items-center gap-6 md:w-flex-1 lg:text-left lg:items-start lg:max-w-[540px]">
              <h2 className="uppercase">So, you want to travel to</h2>
              <h1 className="font-bellefair text-[80px] uppercase text-white leading-none">Space</h1>
              <p>Let’s face it; if you want to go to space, you might as well genuinely go to 
              outer space and not hover kind of on the edge of it. Well sit back, and relax 
              because we’ll give you a truly out of this world experience!</p>
            </article>
            <div className="button_container relative h-full w-full flex items-center justify-center overflow-visible md:flex-1 md:h-fit lg:justify-end lg:max-w-[540px] after:content-[''] after:absolute after:w-[144px] after:h-[144px] md:after:w-[272px] md:after:h-[272px] after:bg-white/50 after:rounded-full after:scale-0 hover:after:scale-125">
              <a id="exploreBtn" href="#" className="uppercase text-dark-blue bg-white h-36 w-36 rounded-full flex items-center justify-center font-bellefair text-lg md:h-[272px] md:w-[272px] md:text-[32px] z-10">Explore</a>
            </div>
          </main>
        </section>
        {/* Destination Section */}
        <Destination />
        {/* Crew Section */}
        <Crew />
        {/* Technology Section */}
        <Technology />
      </div>
    </>
  );
}

export default App;
