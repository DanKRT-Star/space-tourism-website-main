import { useState, useEffect } from "react";

function Crew() {
    const [crews, setCrews] = useState([]);

    useEffect(() => {
        fetch('/data.json')
          .then(res => res.json())
          .then(data => {
            setCrews(data.crew);
          });

        const crewsOptions = document.querySelectorAll('.crews_menu .option');
        const optionsArray = Array.from(crewsOptions);
        const imagesLayout = document.querySelector('.crews_images_layout');
        const infoLayout = document.querySelector('.crews_info_layout');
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
        <section id="crew" className="crew bg-crew-mobile md:bg-crew-tablet lg:bg-crew-desktop bg-cover bg-center bg-no-repeat min-h-screen max-h-screen w-full pt-24 lg:pt-[136px]">
            <main className="w-full h-full text-light-blue p-6 md:p-10 lg:py-12 lg:flex lg:flex-row lg:items-center lg:px-36 overflow-auto">
                <article className="mb-8 lg:w-1/2 lg:h-full lg:mb-0 lg:flex lg:flex-col lg:justify-between">
                    <h2 className="uppercase w-full text-white font-light text-center md:text-left tracking-widest mb-6 text-base md:text-xl lg:text-[28px]"><span className="font-bold text-white/40 mr-6">02</span> Meet your crew</h2>

                        <div className="crews_info_container w-full overflow-hidden mb-6">
                            <div className="crews_info_layout w-[400%] flex">
                                {crews.map(crew => (
                                    <article key={crew.name} className="w-full flex flex-col gap-6 text-center lg:text-left">
                                        <div className="name_and_role flex flex-col font-bellefair uppercase md:gap-4">
                                            <h3 className="text-lg md:text-2xl text-white/50">{crew.role}</h3>
                                            <h2 className="text-2xl md:text-[40px] text-white">{crew.name}</h2>
                                        </div>
                                        <div className="bio">{crew.bio}</div>
                                    </article>
                                ))}
                            </div>
                        </div>

                        <nav className="w-full">
                            <ul className="crews_menu w-fit m-auto flex gap-4 items-center justify-center lg:m-0">
                                <li className="option cursor-pointer w-[10px] h-[10px] rounded-full bg-white/20 lg:w-[15px] lg:h-[15px] hover:bg-white/50 active"></li>
                                <li className="option cursor-pointer w-[10px] h-[10px] rounded-full bg-white/20 lg:w-[15px] lg:h-[15px] hover:bg-white/50"></li>
                                <li className="option cursor-pointer w-[10px] h-[10px] rounded-full bg-white/20 lg:w-[15px] lg:h-[15px] hover:bg-white/50"></li>
                                <li className="option cursor-pointer w-[10px] h-[10px] rounded-full bg-white/20 lg:w-[15px] lg:h-[15px] hover:bg-white/50"></li>
                            </ul>
                        </nav>
                </article>

                <div className="images_container w-full  overflow-hidden lg:w-1/2 lg:h-full">
                    <div className="crews_images_layout w-[400%] flex items-end lg:h-full">
                        {crews.map(crew => (
                            <div key={crew.name} className="relative w-full h-full flex items-center justify-center lg:justify-end after:absolute after:content-[''] after:bottom-0 after:left-0 after:w-full after:h-8 after:bg-gradient-to-t from-dark-blue">
                                <img className="lg:h-full object-contain" src={crew.images.png} alt={crew.name + 'image'} />
                            </div>
                        ))}
                    </div>
                </div>                
            </main>
        </section>
    );
}
export default Crew;