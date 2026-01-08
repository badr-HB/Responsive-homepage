import Link from "next/link";
import Image from "next/image";

export default function Home() {
    function Remove() {
        const SideBar = document.getElementById('SideBar')
        SideBar.classList.remove('left-0')
        SideBar.classList.add('left-[-100%]')
       
    }
    function Toggle() {
        const SideBar = document.getElementById('SideBar')
        SideBar.classList.add('left-0')
        SideBar.classList.remove('left-[-100%]')
        
    }
    return (
        <div>
            <div className="flex gap-3.5 w-full border-2 py-3.5 items-center justify-center rounded-lg mt-4.5 mb-3.5">
                <p className="font-[Outfit] font-medium text-[14px] md:text-[20px] leading-[150%]">Admission is Open, Grab your seat now</p>
                <div className="w-5 h-5 md:w-7.5 md:h-7.5 relative">
                    <Image src={'/Icon.png'} fill alt="" />
                </div>
            </div>
            <div className="w-full  bg-white border-2 rounded-lg flex items-center justify-between">
                <div className="flex items-center gap-0">
                    <div className="bg-[#FF8D4D] py-5.25 2xl:py-5.75 rounded-l-md">
                        <div className="w-fit px-5">
                            <div className="relative w-[137.02px] h-8.5 md:w-38.75 md:h-8.5 2xl:w-[182px] 2xl:h-10">
                                <Image src={'/Logo.png'} fill alt="" />
                            </div>
                        </div>
                    </div>
                    <div className=" h-[76px] border 2xl:h-[85px]"></div>
                </div>
                <div className="">
                    <div className="items-center hidden md:flex">
                        <div className=" h-[76px] border 2xl:h-[85px]"></div>
                        <div className="bg-[#FFEFE5] py-6.5 px-7.5 2xl:py-7 ">
                            <Link href={''} className="font-medium leading-[150%] text-[16px] 2xl:text-[20px] text-[#262626]">Home</Link>
                        </div>
                        <div className=" h-[76px] border 2xl:h-[85px]"></div>
                        <Link href={''} className="px-7.5 font-medium leading-[150%] text-[16px] 2xl:text-[20px] text-[#262626]">About Us</Link>
                        <div className=" h-[76px] border 2xl:h-[85px]"></div>
                        <Link href={''} className="px-7.5 font-medium leading-[150%] text-[16px] 2xl:text-[20px] text-[#262626]">Academics</Link>
                        <div className=" h-[76px] border 2xl:h-[85px]"></div>
                        <Link href={''} className="px-7.5 font-medium leading-[150%] text-[16px] 2xl:text-[20px] text-[#262626]">Admissions</Link>
                        <div className=" h-[76px] border 2xl:h-[85px]"></div>
                        <Link href={''} className="px-7.5 font-medium leading-[150%] text-[16px] 2xl:text-[20px] text-[#262626]">Student Life</Link>
                        <div className=" h-[76px] border 2xl:h-[85px]"></div>
                        <div className="bg-[#FFAE80] rounded-r-md py-6.5 px-7.5 2xl:py-7 ">
                            <Link href={''} className="font-medium leading-[150%] text-[16px] 2xl:text-[20px] text-[#262626]">Contact</Link>
                        </div>
                    </div>
                    <div className="flex items-center bg-[#FFEFE5] rounded-r-xl md:hidden">
                        <div className=" h-[76px] border 2xl:h-[85px]"></div>
                        <div className="py-4.25 px-7.5">
                            <button className="relative w-7.5 h-7.5 " onClick={Toggle}>
                                <Image src={'/Icon 45.png'} fill className=""></Image>
                            </button>
                        </div>
                    </div>

                </div>
            </div>
            {/*side bar*/}
            <div className="">
                <div className="flex flex-col gap-6.25 p-7.5 items-start fixed bg-[#FFEFE5] top-0 left-[-100%] bottom-0 w-full z-999 transition-all duration-500 ease-in-out" id="SideBar">
                    <Image src={'/Icon.png'} width={30} height={30} className="rotate-180" onClick={Remove} />
                    <Link href={''} className="font-medium leading-[150%] text-[16px] text-[#262626]">Home</Link>
                    <Link href={''} className="font-medium leading-[150%] text-[16px] text-[#262626]">About Us</Link>
                    <Link href={''} className="font-medium leading-[150%] text-[16px] text-[#262626]">Academics</Link>
                    <Link href={''} className="font-medium leading-[150%] text-[16px] text-[#262626]">Admissions</Link>
                    <Link href={''} className="font-medium leading-[150%] text-[16px] text-[#262626]">Student Life</Link>
                    <Link href={''} className="font-medium leading-[150%] text-[16px] text-[#262626]">Contact</Link>
                </div>
            </div>
        </div >
    )
}