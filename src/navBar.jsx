
function NavBar({ currentSection, setSection }) {
    const toogleMenuOpen = () => document.querySelector('.navigation').classList.toggle('open');

    const handleNavClick = (id) => {
        setSection(id);
    };

    return (
        <>
        {/* navbar */}
        <nav className="navigation fixed flex items-center justify-between p-6 top-0 left-0 w-full md:p-0 lg:pt-10 z-50">
            {/* logo */}
            <a className="logo relative md:px-10 lg:pl-16 lg:flex-1 lg:flex lg:items-center gap-16 lag:after:content-[''] lg:after:w-full lg:after:h-1 lg:after:bg-white/10 lg:pr-0" href="#" onClick={() => handleNavClick(0)}>
                <img src="/assets/shared/logo.svg" alt="logo"/>
            </a>  
            {/* menu */}
            <div className="menu fixed h-screen w-2/3 top-0 right-0 translate-x-full backdrop-blur-md flex flex-col gap-12 pl-8 md:static md:h-fit md:w-fit md:translate-x-0 md:px-10 md:bg-white/5 md:flex-1 md:items-end lg:pl-16">
                <div className="w-full py-8 pr-6 flex items-center justify-end md:hidden">
                    <button type="button" onClick={toogleMenuOpen}>
                        <img src="/assets/shared/icon-close.svg" alt="close icon" className="md:hidden"/>
                    </button>
                </div>

                <ul className="flex flex-col justify-start gap-8 text-white uppercase text-base font-thin tracking-widest font-barlow-condensed md:flex-row md:gap-12">
                    <li className="relative flex md:h-24 md:items-center">
                        <a id="0" className={`option flex items-center w-full md:h-full after:absolute after:right-0 after:bg-white after:h-full after:w-1 after:scale-0 md:after:bottom-0 md:after:left-0 md:after:w-full md:after:h-1 hover:after:scale-100 hover:after:bg-light-blue${currentSection === 0 ? ' active' : ''}`} href="#" onClick={() => handleNavClick(0)}><span className="font-medium mr-3">00</span>Home</a>
                    </li>
                    <li className="relative flex md:h-24 md:items-center">
                        <a id="1" className={`option flex items-center w-full md:h-full after:absolute after:right-0 after:bg-white after:h-full after:w-1 after:scale-0 md:after:bottom-0 md:after:left-0 md:after:w-full md:after:h-1 hover:after:scale-100 hover:after:bg-light-blue${currentSection === 1 ? ' active' : ''}`} href="#" onClick={() => handleNavClick(1)}><span className="font-medium mr-3">01</span>Destination</a>
                    </li>
                    <li className="relative flex md:h-24 md:items-center">
                        <a id="2" className={`option flex items-center w-full md:h-full after:absolute after:right-0 after:bg-white after:h-full after:w-1 after:scale-0 md:after:bottom-0 md:after:left-0 md:after:w-full md:after:h-1 hover:after:scale-100 hover:after:bg-light-blue${currentSection === 2 ? ' active' : ''}`} href="#" onClick={() => handleNavClick(2)}><span className="font-medium mr-3">02</span>Crew</a>
                    </li>
                    <li className="relative flex md:h-24 md:items-center">
                        <a id="3" className={`option flex items-center w-full md:h-full after:absolute after:right-0 after:bg-white after:h-full after:w-1 after:scale-0 md:after:bottom-0 md:after:left-0 md:after:w-full md:after:h-1 hover:after:scale-100 hover:after:bg-light-blue${currentSection === 3 ? ' active' : ''}`} href="#" onClick={() => handleNavClick(3)}><span className="font-medium mr-3">03</span>Technology</a>
                    </li>
                </ul>
            </div>  

            {/* hamburger menu icon */}
            <button type="button" onClick={toogleMenuOpen} className="md:hidden">
                <img src="/assets/shared/icon-hamburger.svg" alt="menu icon" className="md:hidden"/>
            </button>
        </nav>
        </>
    );
}
export default NavBar;