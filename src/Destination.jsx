import { useState, useEffect } from "react";

function Destination() {
    const [destinations, setDestinations] = useState([]);

    useEffect(() => {
        fetch('/data.json')
         .then(res => res.json())
         .then(data => {
           setDestinations(data.destinations);
        });

        const destinationOptions = document.querySelectorAll('.destination_menu .option');
        const optionsArray = Array.from(destinationOptions);
        const imagesLayout = document.querySelector('.images_layout');
        const infoLayout = document.querySelector('.info_layout');
        optionsArray.forEach((option, idx) => {
            option.addEventListener('click', () => {
                optionsArray.forEach(opt => opt.classList.remove('active'));
                imagesLayout.style.translate = `-${idx * (100 / 4)}%  0`;
                infoLayout.style.translate = `-${idx * (100 / 4)}% 0`;
                option.classList.add('active');
            })
        })
    }, []);

    return (
        <section id="destination" className="destination bg-destination-mobile md:bg-destination-tablet lg:bg-destination-desktop bg-cover bg-center bg-no-repeat min-h-screen max-h-screen w-full pt-24 lg:pt-[136px]">
            <main className="w-full h-full text-light-blue p-6 md:p-10 lg:py-12 overflow-auto lg:flex lg:flex-row lg:items-center lg:px-36">
                <div className="images_container w-full overflow-hidden mb-8 lg:flex-1">
                    <h2 className="uppercase w-full text-white font-light text-center md:text-left tracking-widest mb-6 text-base md:text-xl lg:text-[28px]"><span className="font-bold text-white/40 mr-6">01</span> Pick your destination</h2>
                    <div className="images_layout w-[400%] flex">
                        {destinations.map(destination => (
                            <div key={destination.name} className="w-full flex items-center justify-center py-5">
                                <img src={destination.images.png} alt={destination.name} className="w-2/5 lg:w-7/12 min-w-[150px] h-auto"/>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="info_container flex flex-col m-auto gap-6 w-full overflow-hidden lg:flex-1 md:w-3/4">
                    <nav className="w-full">
                        <ul className="destination_menu flex gap-8 uppercase tracking-widest w-fit m-auto text-center lg:m-0">
                            <li tabIndex={0} className="option relative pb-3 cursor-pointer after:absolute after:content-[''] after:h-1 after:w-full after:bottom-0 after:left-0 after:bg-white after:scale-0 hover:after:scale-100 hover:after:bg-light-blue active">Moon</li>
                            <li tabIndex={0} className="option relative pb-3 cursor-pointer after:absolute after:content-[''] after:h-1 after:w-full after:bottom-0 after:left-0 after:bg-white after:scale-0 hover:after:scale-100 hover:after:bg-light-blue">Mars</li>
                            <li tabIndex={0} className="option relative pb-3 cursor-pointer after:absolute after:content-[''] after:h-1 after:w-full after:bottom-0 after:left-0 after:bg-white after:scale-0 hover:after:scale-100 hover:after:bg-light-blue">Europa</li>
                            <li tabIndex={0} className="option relative pb-3 cursor-pointer after:absolute after:content-[''] after:h-1 after:w-full after:bottom-0 after:left-0 after:bg-white after:scale-0 hover:after:scale-100 hover:after:bg-light-blue">Titan</li>
                        </ul>
                    </nav>

                    <div className="info_layout w-[400%] flex">
                        {destinations.map(destination => (
                            <div key={destination.name} className="w-[calc(100%/4)] text-center lg:text-left">
                                <article className="flex flex-col">
                                    <h1 className="text-white uppercase font-bellefair text-[52px] leading-none mb-4">{destination.name}</h1>
                                    <p className="mb-4">{destination.description}</p>
                                </article>

                                <hr className="my-6 border-t-2 border-solid border-white/10"/>

                                <article className="flex flex-col gap-6 uppercase md:flex-row justify-between md:w-3/4 m-auto lg:m-0">
                                    <div>
                                        <p className="font-light tracking-widest mb-3 text-sm">Avg. Distance</p>
                                        <h2 className="font-bellefair text-[28px] text-white">{destination.distance}</h2>
                                    </div>

                                    <div>
                                        <p className="uppercase font-light tracking-widest mb-3 text-sm">Est. Travel Time</p>
                                        <h2 className="font-bellefair text-[28px] text-white">{destination.travel}</h2>
                                    </div>
                                </article>
                            </div>
                        ))}
                    </div>
                </div>        
            </main>
        </section>
    );
}

export default Destination;