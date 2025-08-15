import { useState, useEffect } from "react";


function Technology() {
    const [technologies, setTechnologies] = useState([]);
    const [isLarge, setIsLarge] = useState(window.innerWidth >= 1024);

    useEffect(() => {
        const fetchData = async () => {
            const res = await fetch('/data.json');
            const data = await res.json();
            setTechnologies(data.technology);
        };

        fetchData();

        const imagesLayout = document.querySelector('.technology_images_layout');
        const infoLayout = document.querySelector('.technology_info_layout');
        const technolofyOptions = document.querySelectorAll('.technologies_menu .option');
        const optionsArray = Array.from(technolofyOptions);

        let selectedIndex = 0;

        const applyTranslate = (index, isLargeScreen) => {
            const value = `${index * (100 / 3)}%`;
            if (isLargeScreen) {
                imagesLayout.style.translate = `0 -${value}`;
                infoLayout.style.translate = `0 -${value}`;
            } else {
                imagesLayout.style.translate = `-${value} 0`;
                infoLayout.style.translate = `-${value} 0`;
            }
        };

        optionsArray.forEach((option, idx) => {
            option.addEventListener('click', () => {
                optionsArray.forEach(opt => opt.classList.remove('active'));
                selectedIndex = idx;
                applyTranslate(selectedIndex, window.innerWidth >= 1024);
                option.classList.add('active');
            });
        });

        const handleResize = () => {
            const isLargeScreen = window.innerWidth >= 1024;
            setIsLarge(isLargeScreen);
            selectedIndex = 0;
            optionsArray.forEach(opt => opt.classList.remove('active'));
            if (optionsArray[0]) optionsArray[0].classList.add('active');
            applyTranslate(selectedIndex, isLargeScreen);
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []); 



    useEffect(() => {
        const technolofyOptions = document.querySelectorAll('.technologies_menu .option');
        const optionsArray = Array.from(technolofyOptions);
        const imagesLayout = document.querySelector('.technology_images_layout');
        const infoLayout = document.querySelector('.technology_info_layout');

        const handleClick = (idx) => {
            optionsArray.forEach(opt => opt.classList.remove('active'));

            if (isLarge) {
                imagesLayout.style.translate = `0 -${idx * (100 / 3)}%`;
                infoLayout.style.translate = `0 -${idx * (100 / 3)}%`;
            } else {
                imagesLayout.style.translate = `-${idx * (100 / 3)}% 0`;
                infoLayout.style.translate = `-${idx * (100 / 3)}% 0`;
            }

            optionsArray[idx].classList.add('active');
        };

        optionsArray.forEach((option, idx) => {
            option.addEventListener('click', () => handleClick(idx));
        });

        return () => {
            optionsArray.forEach((option, idx) => {
                option.removeEventListener('click', () => handleClick(idx));
            });
        };
    }, [isLarge]);


    return (
        <section id="technology" className="technology bg-technology-mobile md:bg-technology-tablet lg:bg-technology-desktop bg-cover bg-center bg-no-repeat min-h-screen max-h-screen w-full pt-24 lg:pt-[136px]">
            <main className="w-full h-full text-light-blue py-6 md:py-10 lg:py-12 overflow-auto lg:flex lg:flex-col">
                <h2 className="uppercase w-full px-6 md:px-10 text-white font-light text-center mb-6 md:text-left tracking-widest text-base md:text-xl lg:text-[28px]"><span className="font-bold text-white/40 mr-6">03</span> Space launch 101</h2>
                
                <div className="flex flex-col gap-8 lg:flex-1 lg:flex lg:flex-row-reverse lg:items-center lg:justify-between overflow-auto">
                    <div className="images_container w-full overflow-hidden lg:h-full lg:w-1/2 lg:flex lg:justify-end">
                        <div className="technology_images_layout w-[300%] lg:w-auto lg:h-[300%] flex flex-row lg:flex-col">
                            {technologies.map(tech => (
                                <div key={tech.name} className="w-full lg:h-1/3 lg:w-fit">
                                    <picture>
                                        <source srcSet={tech.images.portrait} media="(min-width: 1024px)"/>
                                        <img className="w-full lg:h-full" src={tech.images.landscape} alt={tech.name + " image"} />
                                    </picture>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="info_container flex flex-col text-center gap-10 px-6 md:px-10 lg:text-left lg:h-full lg:flex-row lg:items-center lg:w-1/2">
                        <nav className="w-full lg:w-fit">
                            <ul className="technologies_menu w-fit m-auto flex gap-4 justify-center lg:flex-col">
                                <li className="option cursor-pointer w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center text-lg text-white font-bellefair border-2 border-solid border-white/20 hover:border-white active">1</li>
                                <li className="option cursor-pointer w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center text-lg text-white font-bellefair border-2 border-solid border-white/20 hover:border-white">2</li>
                                <li className="option cursor-pointer w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center text-lg text-white font-bellefair border-2 border-solid border-white/20 hover:border-white">3</li>
                            </ul>    
                        </nav>

                        <article className="w-full h-full flex flex-col">
                            <div className="technology_info_container flex-1 w-full overflow-hidden">
                                <div className="technology_info_layout w-[300%] lg:w-auto lg:h-[300%] h-[300%] flex  lg:flex-col">
                                    {technologies.map(tech => (
                                        <div key={tech.name} className="w-full lg:h-full flex flex-col justify-center">
                                            <h3 className="text-lg md:text-2xl lg:text-[32px] text-white/50 md:mb-4 uppercase font-bellefair">The Terminology...</h3>
                                            <h2 className="text-2xl md:text-[40px] lg:text-[56px] uppercase font-bellefair mb-4 leading-none">{tech.name}</h2>
                                            <p className="text-[15px] md:text-base lg:text-lg">{tech.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </article>
                    </div>
                </div>
            </main>
        </section>
    );
}

export default Technology;