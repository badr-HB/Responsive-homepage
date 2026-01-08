import Image from "next/image";
import Link from "next/link";



export default function Home() {
    const width = window.innerWidth;

    let cut = false
    if (width >= 640) {
        cut = true
    }
    else {
        cut = false
    }
    return (
        <footer className="w-full p-7.5 md:px-20 md:pt-20 pb-10 bg-white rounded-xl border-2 shadow-[7px_6px_black] mb-10">
            <div className="flex flex-col md:flex-row gap-20 2xl:justify-between">
                <div className="flex flex-col gap-10">
                    {/*icon div*/}
                    <div className="grid gap-4">
                        <Image src={'/Logo -1.png'} width={182} height={40} className="place-self-center-safe md:place-self-start" />
                        <p className="font-medium 2xl:text-[20px] text-[16px] leading-[150%] text-[#4C4C4D] md:text-start text-center">We believe in the power of play to foster creativity,{cut && (<br />)} problem-solving skills, and imagination.</p>
                    </div>
                    {/*buttons and containers div*/}
                    <div className="flex flex-col gap-5">
                        <Link href={''} className="flex items-center gap-2">
                            <div className="border-2 rounded-xl p-1.5 bg-[#FFF5F0] w-fit">
                                <Image src={'/Subtract.png'} width={17} height={13} alt="" />
                            </div>
                            <p className="font-medium 2xl:text-[20px] text-[16px] leading-[150%]">hello@littlelearners.com</p>
                        </Link>
                        <Link href={''} className="flex items-center gap-2">
                            <div className="border-2 rounded-xl p-1.5 bg-[#FFF5F0] w-fit">
                                <Image src={'/Vector (Stroke) (2).png'} width={17} height={13} alt="" />
                            </div>
                            <p className="font-medium 2xl:text-[20px] text-[16px] leading-[150%]">+91 91813 23 2309</p>
                        </Link>
                        <Link href={''} className="flex items-center gap-2">
                            <div className="border-2 rounded-xl p-1.5 bg-[#FFF5F0] w-fit">
                                <Image src={'/Subtract (1).png'} width={17} height={13} alt="" />
                            </div>
                            <p className="font-medium 2xl:text-[20px] text-[16px] leading-[150%]">Somewhere in the World</p>
                        </Link>
                    </div>
                </div>
                {/*button links*/}
                <div className="flex gap-15">
                    {/* Home div holder*/}
                    <div className=" md:gap-15 md:flex-row flex flex-col gap-12.5">
                        <div className="flex flex-col gap-3.5">
                            <Link href={''} className="font-semibold 2xl:text-[20px] text-[16px] leading-[160%] text-[#262626] mb-1.5">Home</Link>
                            <Link href={''} className="font-medium 2xl:text-[20px] text-[16px] leading-[160%] text-[#333333]">Features</Link>
                            <Link href={''} className="font-medium 2xl:text-[20px] text-[16px] leading-[160%] text-[#333333]">Our Testimonials</Link>
                            <Link href={''} className="font-medium 2xl:text-[20px] text-[16px] leading-[160%] text-[#333333]">FAQ</Link>
                        </div>
                        {/* About us div*/}
                        <div className="flex flex-col gap-3.5">
                            <Link href={''} className="font-semibold 2xl:text-[20px] text-[16px] leading-[160%] text-[#262626] mb-1.5">About Us</Link>
                            <Link href={''} className="font-medium 2xl:text-[20px] text-[16px] leading-[160%] text-[#333333]">Our Mission</Link>
                            <Link href={''} className="font-medium 2xl:text-[20px] text-[16px] leading-[160%] text-[#333333]">Our Vission</Link>
                            <Link href={''} className="font-medium 2xl:text-[20px] text-[16px] leading-[160%] text-[#333333]">Awards and Recognitions</Link>
                            <Link href={''} className="font-medium 2xl:text-[20px] text-[16px] leading-[160%] text-[#333333]">History</Link>
                            <Link href={''} className="font-medium 2xl:text-[20px] text-[16px] leading-[160%] text-[#333333]">Teachers</Link>
                        </div>
                    </div>
                    {/* Academics */}
                    <div className=" md:gap-15 md:flex-row flex flex-col gap-12.5">
                        <div className="flex flex-col gap-3.5">
                            <Link href={''} className="font-semibold 2xl:text-[20px] text-[16px] leading-[160%] text-[#262626] mb-1.5">Academics</Link>
                            <Link href={''} className="font-medium 2xl:text-[20px] text-[16px] leading-[160%] text-[#333333]">Special Features</Link>
                            <Link href={''} className="font-medium 2xl:text-[20px] text-[16px] leading-[160%] text-[#333333]">Gallery</Link>
                        </div>
                        {/*contact */}
                        <div className="flex flex-col gap-3.5">
                            <Link href={''} className="font-semibold 2xl:text-[20px] text-[16px] leading-[160%] text-[#262626] mb-1.5">Contact Us</Link>
                            <Link href={''} className="font-medium 2xl:text-[20px] text-[16px] leading-[160%] text-[#333333]">Information</Link>
                            <Link href={''} className="font-medium 2xl:text-[20px] text-[16px] leading-[160%] text-[#333333]">Map & Direction</Link>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex flex-col gap-5 mt-10">
                <div className="border w-full h-px border-[gray]"></div>
                <div className="flex flex-col md:flex-row gap-5 items-center">
                    <div className="flex items-center gap-0.25">
                        <Link href={''} className="font-medium text-[12.5px] 2xl:text-[20px] md:text-[16px] leading-[150%]">Terms of Service</Link>
                        <div className="border-2 border-[#262626] md:w-6 2xl:text-[20px] md:h-0 h-6 md:rotate-90"></div>
                        <Link href={''} className="font-medium text-[12.5px] 2xl:text-[20px] md:text-[16px] leading-[150%]">Privacy Policy</Link>
                        <div className="border-2 border-[#262626] md:w-6 2xl:text-[20px] md:h-0 h-6 md:rotate-90"></div>
                        <Link href={''} className="font-medium text-[12.5px] 2xl:text-[20px] md:text-[16px] leading-[150%]">Cookie Policy</Link>
                    </div>
                    <div className="flex gap-3.5">
                        {/*social media icons*/}
                        <div className="border-2 rounded-md p-3.5 bg-[#FFDECC] w-fit">
                            <Link href={''} className=""><Image src={'/Vector (2).png'} width={25} height={19.88} alt="" /></Link>
                        </div>
                        <div className="border-2 rounded-md p-3.5 bg-[#FFDECC] w-fit">
                            <Link href={''} className=""><Image src={'/Vector (3).png'} width={25} height={19.88} alt="" /></Link>
                        </div>
                        <div className="border-2 rounded-md p-3.5 bg-[#FFDECC] w-fit">
                            <Link href={''} className=""><Image src={'/Vector (4).png'} width={25} height={19.88} alt="" /></Link>
                        </div>
                    </div>
                </div>
                <div className="border w-full h-px border-[gray]"></div>
                <p className="mt-4 font-medium text-[14px] 2xl:text-[20px] md:text-[16px] leading-[150%] text-[#656567] text-center">Copyright © [2023] Little Learners Academy. All rights reserved.</p>
            </div>
        </footer>
    )
}