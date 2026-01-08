"use client"

import Link from "next/link";
import Image from "next/image";
import Header from "../../componement/Header"
import Footer from "../../componement/Footer"
import { useState } from "react";
import next from "next";


let switcher = false;
let changer = false;
let visibler = false;
let number = 0;

export default function Home() {
  let [counter, value] = useState(0);

  const Next = () => {
    if (number === 0 || number === 1 || number === 2) {
      number++
      if (number === 0 || number === 1 || number === 2) {
        value(counter = number)
      }
      else {
        value(counter = (number = 0))
      }
    }

  }
  const Previous = () => {

    if (number === 0 || number === 1 || number === 2) {
      number--
      if (number === 0 || number === 1 || number === 2) {
        value(counter = number)
      }
      else {
        value(counter = (number = 2))
      }

    }
  }







  const width = window.innerWidth;

  let cut = false
  if (width >= 640) {
    cut = true
  }
  else {
    cut = false
  }


  let [hidden, hide] = useState(null)
  function ToggleIt(id) {
    if (id === 100 || id === 200 || id === 300 || id === 400 || id === 500 || id === 600 || id === 700 || id === 800) {
      if (switcher === false) {
        switcher = true
        if ((id === 100 || id === 200 || id === 300 || id === 400 || id === 500 || id === 600 || id === 700 || id === 800)) {
          hide(hidden = id)
        }
      }
      else {
        switcher = false
        hide(hidden = false)
      }
    }
  }
  /* *********************************************************** */
  let [isVisibale, setIsVisibale] = useState(false)
  function toggleVisibility(id) {
    if (id === 100 || id === 200 || id === 300 || id === 400 || id === 500 || id === 600 || id === 700 || id === 800) {
      if (changer === true) {
        changer = false
        if (id === 100) {
          setIsVisibale(isVisibale = "A")

        }
        else if (id === 200) {
          setIsVisibale(isVisibale = "C")

        }
        else if (id === 300) {
          setIsVisibale(isVisibale = "E")

        }
        else if (id === 400) {
          setIsVisibale(isVisibale = "G")

        }
        else if (id === 500) {
          setIsVisibale(isVisibale = "I")

        }
        else if (id === 600) {
          setIsVisibale(isVisibale = 'K')

        }
        else if (id === 700) {
          setIsVisibale(isVisibale = 'M')

        }
        else {
          setIsVisibale(isVisibale = "O")

        }

      }
      else {
        changer = true
        setIsVisibale(!isVisibale)
      }

    }
  }
  /* ********************************************************* */
  let [isntVisible, setonVisibale] = useState(false)
  function togglethisVisibility(id) {
    if (id === 100 || id === 200 || id === 300 || id === 400 || id === 500 || id === 600 || id === 700 || id === 800) {
      if (visibler === false) {
        visibler = true
        if (id === 100) {
          setonVisibale(isntVisible = "B")

        }
        else if (id === 200) {
          setonVisibale(isntVisible = "D")

        }
        else if (id === 300) {
          setonVisibale(isntVisible = "F")
        }
        else if (id === 400) {
          setonVisibale(isntVisible = "H")
        }
        else if (id === 500) {
          setonVisibale(isntVisible = "J")
        }
        else if (id === 600) {
          setonVisibale(isntVisible = "L")
        }
        else if (id === 700) {
          setonVisibale(isntVisible = "N")
        }
        else {
          setonVisibale(isntVisible = "P")
        }
      }
      else {
        visibler = false
        setonVisibale(!isntVisible)
      }
    }
  }


  /* ****************************************************************************** */
  return (
    <div>
      <Header />
      <section className="basis-full md:basis-7.5/10 md:flex justify-center items-center gap-15 mt-12.5 md:mt-20 mb-50">
        <div className="relative md:w-5/10 md:h-196.25 w-full h-102.5 bg-[#FFBE99]">
          <Image src={'/Image.png'} fill alt="" className="" />
        </div>
        <div className="w-full md:w-5/10 mt-10 md:-mt-10">
          <p className="font-medium text-[16px] md:text-[18px] 2xl:text-[22px] leading-[150%] text-center md:text-start  underline">Welcome to Little Learners Academy</p>
          <h1 className="font-extrabold text-[30px] md:text-[40px] 2xl:text-[54px] leading-[130%] mb-7.5 text-center md:text-start">Where Young Minds Blossom and <span className="text-[#FF8D4D] text-center">Dreams Take Flight.</span></h1>
          <p className="mb-15 font-medium text-[16px] 2xl:text-[20px] leading-[150%] text-center md:text-start">Our kinder garden school provides a nurturing and stimulating environment, fostering a love for learning that lasts a lifetime. Join us as we embark on an exciting educational journey together!</p>
          <div className="bg-[#FFEFE5] w-full flex flex-col md:flex-row gap-5 md:gap-7.5 2xl:gap-5 border-2 px-12.5 py-6 rounded-xl items-center shadow-[10px_15px_15px_#FF8D4D] 2xl:justify-between">
            <div>
              <p className=" font-extrabold text-[44px] leading-[150%]">+7000</p>
              <p className=" font-medium text-[16px]  md-[18px] leading-[150%]">Students Passed Out</p>
            </div>
            <div className="w-full border-2 md:hidden"></div>
            <div>
              <p className=" font-extrabold text-[44px] leading-[150%]">+37</p>
              <p className=" font-medium text-[16px]  md-[18px] leading-[150%]">Awards & Recognitions</p>
            </div>
            <div className="w-full border-2 md:hidden"></div>
            <div>
              <p className=" font-extrabold text-[44px] leading-[150%]">+15</p>
              <p className=" font-medium text-[16px]  md-[18px] leading-[150%]">Experience Educators</p>
            </div>
          </div>
        </div>
      </section>
      <section className="">
        <div>
          <div className="flex items-center justify-center mb-4">
            <p className="md:w-[300px] w-[240px] h-fit px-5 py-2.5 bg-white font-medium text-[14px] md:text-[18px] border-2 rounded-lg text-center">Children Deserve Bright Future</p>
          </div>
          <h2 className="font-[Raleway] font-bold text-[38px] md:text-[58px] leading-[130%] text-center">Our Benefits</h2>
          <p className="font-[Outfit] font-medium md:text-[20px] text-[16px] leading-[150%] text-center">With a dedicated team of experienced educators, state-of-the-art facilities, and a comprehensive curriculum,<br />we aim to lay a strong foundation for your child's future.</p>
        </div>
        {/* div box */}
        <div className="w-full gap-5 md:gap-12.5 grid justify-center grid-cols-1 grid-rows-6 md:grid-cols-3 md:grid-rows-2 mt-[100px] relative">
          {/* *************************************************************************************** */}
          <div className="relative w-full h-[250px] md:h-[320px] flex items-center justify-center">
            <div className="bg-white px-7.5 pb-7.5 pt-12.5 md:py-12.5 border-2 shadow-[5px_5px_black] rounded-xl gap-5">
              <h3 className="font-[Raleway] font-bold text-[22px] md:text-[28px] leading-[130%]">Holistic Learning Approach</h3>
              <p className="font-[Outfit] font-medium text-[16px] md:text-[20px] leading-[150%]">Our curriculum focuses on nurturing cognitive, social, emotional, and physical development, ensuring a well-rounded education.</p>
            </div>
            <Image src={'/Icon (1).png'} width={60} height={60} alt="" className="p-4 border-2 bg-[#FFDECC] rounded-xl absolute top-0 left-7"></Image>
          </div>
          {/* *************************************************************************************** */}
          <div className=" relative w-full h-[250px] md:h-[320px] flex items-center justify-center">
            <div className="bg-white px-7.5 pb-7.5 md:px-12.5 pt-12.5 md:pt-20 md:pb-12.5 border-2 shadow-[5px_5px_black] rounded-xl gap-5">
              <h3 className="font-[Raleway] font-bold text-[22px] md:text-[28px] leading-[130%]">Experienced Educators</h3>
              <p className="font-[Outfit] font-medium text-[16px] md:text-[20px] leading-[150%]">Our passionate and qualified teachers create a supportive and stimulating learning environment.
              </p>
            </div>
            <Image src={'/crown.fill.png'} width={60} height={60} alt="" className="p-4 border-2 bg-[#FFDECC] rounded-xl absolute top-0 left-7"></Image>
          </div>
          {/* *************************************************************************************** */}
          <div className="relative w-full h-[250px] md:h-[320px] flex items-center justify-center">
            <div className="bg-white px-7.5 pb-7.5 md:px-12.5 pt-12.5 md:pt-20 md:pb-12.5 border-2 shadow-[5px_5px_black] rounded-xl gap-5">
              <h3 className="font-[Raleway] font-bold text-[22px] md:text-[28px] leading-[130%]">Nurturing Environment</h3>
              <p className="font-[Outfit] font-medium text-[16px] md:text-[20px] leading-[150%]">We prioritize safety and provide a warm and caring atmosphere for every child.</p>
            </div>
            <Image src={'/Icon (2).png'} width={60} height={60} alt="" className="p-4 border-2 bg-[#FFDECC] rounded-xl absolute top-0 left-7"></Image>
          </div>
          {/* *************************************************************************************** */}
          <div className="relative w-full h-[250px] md:h-[320px] flex items-center justify-center">
            <div className="bg-white px-7.5 pb-7.5 md:px-12.5 pt-12.5 md:pt-20 md:pb-12.5 border-2 shadow-[5px_5px_black] rounded-xl gap-5">
              <h3 className="font-[Raleway] font-bold text-[22px] md:text-[28px] leading-[130%]">Play-Based Learning</h3>
              <p className="font-[Outfit] font-medium text-[16px] md:text-[20px] leading-[150%]">We believe in the power of play to foster creativity, problem-solving skills, and imagination.</p>
            </div>
            <Image src={'/Icon (3).png'} width={60} height={60} alt="" className="p-4 border-2 bg-[#FFDECC] rounded-xl absolute top-0 left-7"></Image>
          </div>
          {/* *************************************************************************************** */}
          <div className="relative w-full h-[250px] md:h-[320px] flex items-center justify-center">
            <div className="bg-white px-7.5 pb-7.5 md:px-12.5 pt-12.5 md:pt-20 md:pb-12.5 border-2 shadow-[5px_5px_black] rounded-xl gap-5">
              <h3 className="font-[Raleway] font-bold text-[22px] md:text-[28px] leading-[130%]">Individualized Attention</h3>
              <p className="font-[Outfit] font-medium text-[16px] md:text-[20px] leading-[150%]">Our small class sizes enable personalized attention, catering to each child's unique needs.</p>
            </div>
            <Image src={'/Icon (4).png'} width={60} height={60} alt="" className="p-4 border-2 bg-[#FFDECC] rounded-xl absolute top-0 left-7"></Image>
          </div>
          {/* *************************************************************************************** */}
          <div className="relative w-full h-[250px] md:h-[320px] flex items-center justify-center">
            <div className="bg-white px-7.5 pb-7.5 md:px-12.5 pt-12.5 md:pt-20 md:pb-12.5 border-2 shadow-[5px_5px_black] rounded-xl gap-5">
              <h3 className="font-[Raleway] font-bold text-[22px] md:text-[28px] leading-[130%]">Parent Involvement</h3>
              <p className="font-[Outfit] font-medium text-[16px] md:text-[20px] leading-[150%]">We foster a strong parent-school partnership to ensure seamless communication and collaboration.</p>
            </div>
            <Image src={'/Icon (5).png'} width={60} height={60} alt="" className="p-4 border-2 bg-[#FFDECC] rounded-xl absolute top-0 left-7"></Image>
          </div>
          {/* *************************************************************************************** */}
        </div>
      </section>
      <section className="w-full mt-50">
        <div className="mb-25 flex flex-col items-center justify-center gap-[20px]">
          <div className="border-2 rounded-lg md:w-[235px] h-fit">
            <p className="font-medium text-[14px] md:text-[18px] leading-[150%] bg-white py-2 px-3.5 md:py-2.5 md:px-5 rounded-lg text-center md:text-start">Their Happy Words 🤗</p>
          </div>
          <h2 className="font-bold text-[38px] md:text-[58px] leading-[130%]">Our Testimonials</h2>
          <p className="font-medium text-[16px] md:text-[20px] leading-[150%] text-center">Our testimonials are heartfelt reflections of the nurturing environment we provide, where children flourish both{cut && (<br />)} academically and emotionally.</p>
        </div>
        <div className=" w-full flex flex-col md:flex-row items-center gap-12.5 mb-37.5">
          {/*scroll button */}
          <button className="hidden md:block p-5.25 bg-white border rounded-lg cursor-pointer"><Image src={'/Vector (Stroke).png'} width={15} height={12} /></button>
          {/* container */}
          {
            <div className={`w-full md:w-3/10 h-[320px] gap-5 md:h-[400px] bg-white shadow-[12px_10px_black] rounded-lg border-2 flex flex-col items-center justify-between p-7.5 md:p-[40px] ${counter === 0 ? "flex" : "hidden"} md:flex`}>
              <div>
                <div className="relative p-3.25 bg-[#FFF5F0] border rounded-[50%] w-19 h-19 flex items-center">
                  <Image src={'/Group.png'} width={40} height={40} className="" />
                </div>
                <p className="font-semibold text-[20px] leading-[150%]">Jennifer B</p>
              </div>
              <div className="flex gap-1 ">
                <Image src={'/Shape.png'} width={20} height={20} alt="" className="" />
                <Image src={'/Shape.png'} width={20} height={20} alt="" className="" />
                <Image src={'/Shape.png'} width={20} height={20} alt="" className="" />
                <Image src={'/Shape.png'} width={20} height={20} alt="" className="" />
                <Image src={'/Shape.png'} width={20} height={20} alt="" className="" />
              </div>
              <p className="font-medium text-[16px] leading-[150%] text-center">Little Learners Academy has been a second home for my child. The caring staff and engaging programs have made her excited to go to school every day!</p>
            </div>
          }
          {/*container */}
          {
            <div className={`w-full  md:w-3/10 h-[320px] gap-5 md:h-100 bg-white shadow-[12px_10px_black] rounded-lg border-2 flex-col items-center justify-between p-7.5 md:p-10 ${counter === 1 ? "flex" : "hidden"} md:flex`}>
              <div>
                <div className="relative p-3.25 bg-[#FFF5F0] border rounded-[50%] w-19 h-19 flex items-center">
                  <Image src={'/Group (1).png'} width={40} height={40} className="" />
                </div>
                <p className="font-semibold text-[20px] leading-[150%]">David K</p>
              </div>
              <div className="flex gap-1 ">
                <Image src={'/Shape.png'} width={20} height={20} alt="" className="" />
                <Image src={'/Shape.png'} width={20} height={20} alt="" className="" />
                <Image src={'/Shape.png'} width={20} height={20} alt="" className="" />
                <Image src={'/Shape.png'} width={20} height={20} alt="" className="" />
                <Image src={'/Shape.png'} width={20} height={20} alt="" className="" />
              </div>
              <p className="font-medium text-[16px] leading-[150%] text-center">Choosing Little Learners Academy for my daughter was the best decision. She has thrived in their nurturing and stimulating environment.</p>
            </div>
          }
          {/*container*/}
          {
            <div className={`w-full md:w-3/10 h-[320px] md:h-100 gap-5 bg-white shadow-[12px_10px_black] rounded-lg border-2 flex flex-col items-center justify-between p-7.5 md:p-10 ${counter === 2 ? "flex" : "hidden"} md:flex`}>
              <div>
                <div className="relative p-3.25 bg-[#FFF5F0] border rounded-[50%] w-19 h-19 flex items-center">
                  <Image src={'/Group (2).png'} width={40} height={40} className="" />
                </div>
                <p className="font-semibold text-[20px] leading-[150%]">Emily L</p>
              </div>
              <div className="flex gap-1 ">
                <Image src={'/Shape.png'} width={20} height={20} alt="" className="" />
                <Image src={'/Shape.png'} width={20} height={20} alt="" className="" />
                <Image src={'/Shape.png'} width={20} height={20} alt="" className="" />
                <Image src={'/Shape.png'} width={20} height={20} alt="" className="" />
                <Image src={'/Shape.png'} width={20} height={20} alt="" className="" />
              </div>
              <p className="font-medium text-[16px] leading-[150%] text-center">My son's social and academic growth has been remarkable since joining Little Learners Academy. I am grateful for the supportive and dedicated teachers.</p>
            </div>
          }
          {/* *************** */}
          <button className=" hidden md:block p-5.25 bg-white border rounded-lg cursor-pointer"><Image src={'/Vector (Stroke) (1).png'} width={15} height={12} /></button>
          <div className="md:hidden flex gap-5">
            <button onClick={Previous} className="p-5.25 bg-white border rounded-lg cursor-pointer"><Image src={'/Vector (Stroke).png'} width={15} height={12} /></button>
            <button onClick={Next} className="p-5.25 bg-white border rounded-lg cursor-pointer"><Image src={'/Vector (Stroke) (1).png'} width={15} height={12} /></button>
          </div>
        </div>
      </section>
      <section>
        <div className="mb-25 flex flex-col items-center justify-center gap-[20px]">
          <div className="border-2 rounded-lg w-fit md:w-[250px] h-fit">
            <p className="font-medium text-[14px] text-center md:text-start md:text-[18px] leading-[150%] bg-white py-2.5 px-5 rounded-lg">Solutions For The Doubts</p>
          </div>
          <h2 className="font-bold text-[38px] md:text-[58px] leading-[130%] text-center">Frequently Asked Questions</h2>
          <p className="font-medium text-[16px] md:text-[20px] leading-[150%] text-center">Find all the essential information you need in our FAQ section, designed to address the most frequently asked questions and{(cut && <br />)}help you make informed decisions for your child's education.</p>
        </div>
        <div className="w-full flex flex-col md:flex-row gap-12">
          <div className="w-full md:w-5/10 flex flex-col gap-7">
            <div className={`w-full border-2 px-[24px] py-7.5 md:p-10 rounded-lg flex flex-col gap-[24px]  ${isntVisible === "B" ? "bg-[white]" : "bg-[#FFEFE5]"}`} data-dev>
              <div className="flex items-center justify-between cursor-pointer select-none" onClick={() => {
                ToggleIt(100)
                toggleVisibility(100)
                togglethisVisibility(100)
              }}>
                <p className="font-semibold text-[15px] md:text-[22px] leading-[150%]">What are the school hours at Little Learners Academy?</p>
                <div className="bg-[#FFF5F0] rounded-[8px] md:w-10 md:h-10 w-7.5 h-7.5  border-2 flex items-center justify-center" >
                  {isVisibale !== "A" && isntVisible !== "B" && (<Image src={'/Vector (1).png'} width={18} height={15} className="" id="Image" />)}
                  {isVisibale === "A" && (<Image src={'/Vector (1).png'} width={18} height={15} className="" id="Image" />)}
                  {isntVisible === "B" && (<Image src={'/Vector.png'} width={18} height={15} className="" id="Image" />)}
                </div>
              </div>

              {hidden === 100 && <div className="border w-9/10" data-divborder ></div>}
              {hidden === 100 && <p className="font-medium text-[16px] md:text-[20px] leading-[150%]" data-text >Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up.</p>}
            </div>
            {/********************************************************************************************************************************************************************** */}
            <div className={`w-full border-2 px-[24px] py-7.5 md:p-10 rounded-lg flex flex-col gap-[24px]  ${isntVisible === "D" ? "bg-white" : "bg-[#FFEFE5]"}`} data-dev>
              <div className="flex items-center justify-between cursor-pointer select-none" onClick={() => {
                ToggleIt(200)
                toggleVisibility(200)
                togglethisVisibility(200)
              }}>
                <p className="font-semibold text-[15px] md:text-[22px] leading-[150%]">Is there a uniform policy for students?</p>
                <div className="bg-[#FFF5F0] rounded-[8px] md:w-10 md:h-10 w-7.5 h-7.5  border-2 flex items-center justify-center" >
                  {isVisibale !== "C" && isntVisible !== "D" && (<Image src={'/Vector (1).png'} width={18} height={15} className="" id="Image" />)}
                  {isVisibale === "C" && (<Image src={'/Vector (1).png'} width={18} height={15} className="" id="Image" />)}
                  {isntVisible === "D" && (<Image src={'/Vector.png'} width={18} height={15} className="" id="Image" />)}
                </div>
              </div>

              {hidden === 200 && <div className="border w-9/10" ></div>}
              {hidden === 200 && <p className="font-medium text-[16px] md:text-[20px] leading-[150%]" >  Yes, students are required to wear the official school uniform during school
                hours. The uniform helps promote a sense of equality, discipline, and school
                identity, while also making it easy for staff to recognize students on campus.</p>}
            </div>
            {/********************************************************************************************************************************************************************** */}
            <div className={`w-full border-2 px-[24px] py-7.5 md:p-10 rounded-lg flex flex-col gap-[24px] ${isntVisible === "F" ? "bg-white" : "bg-[#FFEFE5]"}`} data-dev>
              <div className="flex items-center justify-between cursor-pointer select-none" onClick={() => {
                ToggleIt(300)
                toggleVisibility(300)
                togglethisVisibility(300)
              }}>
                <p className="font-semibold text-[15px] md:text-[22px] leading-[150%]">What extracurricular activities are available for students?</p>
                <div className="bg-[#FFF5F0] rounded-[8px] md:w-10 md:h-10 w-7.5 h-7.5  border-2 flex items-center justify-center" >
                  {isVisibale !== "E" && isntVisible !== "F" && (<Image src={'/Vector (1).png'} width={18} height={15} className="" id="Image" />)}
                  {isVisibale === "E" && (<Image src={'/Vector (1).png'} width={18} height={15} className="" id="Image" />)}
                  {isntVisible === "F" && (<Image src={'/Vector.png'} width={18} height={15} className="" id="Image" />)}
                </div>
              </div>

              {hidden === 300 && <div className="border w-9/10" ></div>}
              {hidden === 300 && <p className="font-medium text-[16px] md:text-[20px] leading-[150%]" >   Students can participate in a variety of extracurricular activities,
                including sports, art and craft sessions, music classes, drama clubs, and
                educational field trips. These activities are designed to support creativity,
                teamwork, and overall personal development.</p>}
            </div>
            {/********************************************************************************************************************************************************************** */}
            <div className={`w-full border-2 px-[24px] py-7.5 md:p-10 rounded-lg flex flex-col gap-[24px] ${isntVisible === "H" ? "bg-white" : "bg-[#FFEFE5]"}`} data-dev>
              <div className="flex items-center justify-between cursor-pointer select-none" onClick={() => {
                ToggleIt(400)
                toggleVisibility(400)
                togglethisVisibility(400)
              }}>
                <p className="font-semibold text-[15px] md:text-[22px] leading-[150%]">What extracurricular activities are available for students?</p>
                <div className="bg-[#FFF5F0] rounded-[8px] md:w-10 md:h-10 w-7.5 h-7.5  border-2 flex items-center justify-center" >
                  {isVisibale !== "G" && isntVisible !== "H" && (<Image src={'/Vector (1).png'} width={18} height={15} className="" id="Image" />)}
                  {isVisibale === "G" && (<Image src={'/Vector (1).png'} width={18} height={15} className="" id="Image" />)}
                  {isntVisible === "H" && (<Image src={'/Vector.png'} width={18} height={15} className="" id="Image" />)}
                </div>
              </div>

              {hidden === 400 && <div className="border w-9/10" ></div>}
              {hidden === 400 && <p className="font-medium text-[16px] md:text-[20px] leading-[150%]" >   Students can participate in a variety of extracurricular activities,
                including sports, art and craft sessions, music classes, drama clubs, and
                educational field trips. These activities are designed to support creativity,
                teamwork, and overall personal development.</p>}
            </div>
          </div>
          {/********************************************************************************************************************************************************************** */}
          <div className="w-full md:w-5/10 flex flex-col gap-7">
            <div className={`w-full border-2 px-[24px] py-7.5 md:p-10 rounded-lg flex flex-col gap-[24px] ${isntVisible === "J" ? "bg-white" : "bg-[#FFEFE5]"}`} data-dev>
              <div className="flex items-center justify-between cursor-pointer select-none" onClick={() => {
                ToggleIt(500)
                toggleVisibility(500)
                togglethisVisibility(500)
              }}>
                <p className="font-semibold text-[15px] md:text-[22px] leading-[150%]">How do you handle food allergies and dietary restrictions?</p>
                <div className="bg-[#FFF5F0] rounded-[8px] md:w-10 md:h-10 w-7.5 h-7.5  border-2 flex items-center justify-center" >
                  {isVisibale !== "I" && isntVisible !== "J" && (<Image src={'/Vector (1).png'} width={18} height={15} className="" id="Image" />)}
                  {isVisibale === "I" && (<Image src={'/Vector (1).png'} width={18} height={15} className="" id="Image" />)}
                  {isntVisible === "J" && (<Image src={'/Vector.png'} width={18} height={15} className="" id="Image" />)}
                </div>
              </div>

              {hidden === 500 && <div className="border w-9/10" ></div>}
              {hidden === 500 && <p className="font-medium text-[16px] md:text-[20px] leading-[150%]" >The school takes food allergies and dietary restrictions very seriously.
                Parents are asked to inform staff of any allergies or special dietary needs,
                and meals are planned accordingly. Strict guidelines are followed to ensure
                student safety and prevent cross-contamination.</p>}
            </div>
            {/********************************************************************************************************************************************************************** */}
            <div className={`w-full border-2 px-[24px] py-7.5 md:p-10 rounded-lg flex flex-col gap-[24px] ${isntVisible === "L" ? "bg-white" : "bg-[#FFEFE5]"}`} data-dev>
              <div className="flex items-center justify-between cursor-pointer select-none" onClick={() => {
                ToggleIt(600)
                toggleVisibility(600)
                togglethisVisibility(600)
              }}>
                <p className="font-semibold text-[15px] md:text-[22px] leading-[150%]">What is the teacher-to-student ratio at Little Learners Academy?</p>
                <div className="bg-[#FFF5F0] rounded-[8px] md:w-10 md:h-10 w-7.5 h-7.5  border-2 flex items-center justify-center" >
                  {isVisibale !== "K" && isntVisible !== "L" && (<Image src={'/Vector (1).png'} width={18} height={15} className="" id="Image" />)}
                  {isVisibale === "K" && (<Image src={'/Vector (1).png'} width={18} height={15} className="" id="Image" />)}
                  {isntVisible === "L" && (<Image src={'/Vector.png'} width={18} height={15} className="" id="Image" />)}
                </div>
              </div>

              {hidden === 600 && <div className="border w-9/10" ></div>}
              {hidden === 600 && <p className="font-medium text-[16px] md:text-[20px] leading-[150%]" >Little Learners Academy maintains a low teacher-to-student ratio to ensure
                that each child receives personalized attention. This approach helps
                teachers support individual learning needs and fosters a more engaging and
                effective classroom environment.</p>}
            </div>
            {/********************************************************************************************************************************************************************** */}
            <div className={`w-full border-2 px-[24px] py-7.5 md:p-10 rounded-lg flex flex-col gap-[24px] ${isntVisible === "N" ? "bg-white" : "bg-[#FFEFE5]"}`} data-dev>
              <div className="flex items-center justify-between cursor-pointer select-none" onClick={() => {
                ToggleIt(700)
                toggleVisibility(700)
                togglethisVisibility(700)
              }}>
                <p className="font-semibold text-[15px] md:text-[22px] leading-[150%]">How do you handle discipline and behavior management?</p>
                <div className="bg-[#FFF5F0] rounded-[8px] md:w-10 md:h-10 w-7.5 h-7.5  border-2 flex items-center justify-center" >
                  {isVisibale !== "M" && isntVisible !== "N" && (<Image src={'/Vector (1).png'} width={18} height={15} className="" id="Image" />)}
                  {isVisibale === "M" && (<Image src={'/Vector (1).png'} width={18} height={15} className="" id="Image" />)}
                  {isntVisible === "N" && (<Image src={'/Vector.png'} width={18} height={15} className="" id="Image" />)}
                </div>
              </div>

              {hidden === 700 && <div className="border w-9/10" ></div>}
              {hidden === 700 && <p className="font-medium text-[16px] md:text-[20px] leading-[150%]" >The school promotes positive behavior through clear rules, consistent
                guidance, and encouragement. Teachers use a combination of praise, gentle
                reminders, and structured interventions to help students understand
                expectations and develop self-discipline in a supportive environment.</p>}
            </div>
            {/********************************************************************************************************************************************************************** */}
            <div className={`w-full border-2 px-[24px] py-7.5 md:p-10 rounded-lg flex flex-col gap-[24px] ${isntVisible === "P" ? "bg-white" : "bg-[#FFEFE5]"}`} data-dev>
              <div className="flex items-center justify-between cursor-pointer select-none" onClick={() => {
                ToggleIt(800)
                toggleVisibility(800)
                togglethisVisibility(800)
              }}>
                <p className="font-semibold text-[15px] md:text-[22px] leading-[150%]">How do I apply for admission to Little Learners Academy?</p>
                <div className="bg-[#FFF5F0] rounded-[8px] md:w-10 md:h-10 w-7.5 h-7.5  border-2 flex items-center justify-center" >
                  {isVisibale !== "O" && isntVisible !== "P" && (<Image src={'/Vector (1).png'} width={18} height={15} className="" id="Image" />)}
                  {isVisibale === "O" && (<Image src={'/Vector (1).png'} width={18} height={15} className="" id="Image" />)}
                  {isntVisible === "P" && (<Image src={'/Vector.png'} width={18} height={15} className="" id="Image" />)}
                </div>
              </div>

              {hidden === 800 && <div className="border w-9/10" ></div>}
              {hidden === 800 && <p className="font-medium text-[16px] md:text-[20px] leading-[150%]" >  To apply for admission, parents can fill out the application form available
                on the school’s website or visit the school office in person. Once the
                application is submitted, the admissions team will guide you through the
                enrollment process, including any necessary interviews or assessments..</p>}
            </div>
          </div>
          {/********************************************************************************************************************************************************************** */}
        </div>
      </section >
      <section className="mt-20 md:mt-[200px] mb-20 md:mb-[200px]">
        <div className="mb-25 flex flex-col items-center justify-center gap-[20px]">
          <div className="border-2 rounded-lg w-fit h-fit">
            <p className="font-medium text-[14px] md:text-[18px] text-center leading-[150%] bg-white py-2 md:py-2.5 px-3.5 md:px-5 rounded-lg">Explore More</p>
          </div>
          <h2 className="font-bold text-[38px] text-center md:text-[58px] leading-[130%]">Navigate through our Pages</h2>
          <p className="font-medium text-[16px] md:text-[20px] leading-[150%] text-center">Your gateway to discovering a wealth of valuable information about our kindergarten school, Feel free to explore{cut && (<br />)} and learn more about the enriching experiences that await your child at our kindergarten school.</p>
        </div>
        {/* the div that hold both divs that containe the whole content*/}
        <div className="w-full flex flex-col md:flex-row md:gap-5 gap-5">
          <div className="w-full md:w-5/10 flex flex-col gap-10">
            <div className="w-full bg-white p-10 md:p-15 flex flex-col items-center justify-center gap-15 border-2 rounded-[12px] shadow-[8px_6px_black] ">
              {/************************************************/}
              <div className="w-full md:w-[613px] flex flex-col items-center justify-center gap-7">
                <h2 className="font-bold text-[28px] md:text-[34px] 2xl:text-[48px] leading-[130%]">About Us</h2>
                {/*////////////////////////////////////////*/}
                <svg className="hidden md:block" width="504" height="24" viewBox="0 0 504 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="58" height="12" transform="translate(427 6)" fill="#FFBE99" />
                  <line x1="427" y1="11" x2="479" y2="11" stroke="black" stroke-width="2" />
                  <circle cx="492" cy="12" r="11" fill="white" stroke="#262626" stroke-width="2" />
                  <rect width="75" height="12" transform="translate(342 6)" fill="#FFBE99" />
                  <line x1="342" y1="11" x2="411" y2="11" stroke="black" stroke-width="2" />
                  <rect width="75" height="12" transform="translate(257 6)" fill="#FFBE99" />
                  <line x1="257" y1="11" x2="326" y2="11" stroke="black" stroke-width="2" />
                  <rect width="75" height="12" transform="translate(172 6)" fill="#FFBE99" />
                  <line x1="172" y1="11" x2="241" y2="11" stroke="black" stroke-width="2" />
                  <rect width="75" height="12" transform="translate(87 6)" fill="#FFBE99" />
                  <line x1="87" y1="11" x2="156" y2="11" stroke="black" stroke-width="2" />
                  <rect width="61" height="12" transform="translate(16 6)" fill="#FFBE99" />
                  <line x1="16" y1="11" x2="71" y2="11" stroke="black" stroke-width="2" />
                  <circle cx="12" cy="12" r="11" fill="white" stroke="#262626" stroke-width="2" />
                </svg>
                {/***********responsive drawing******************* */}
                <svg className="block md:hidden" width="282" height="24" viewBox="0 0 282 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="21" height="12" transform="translate(242 6)" fill="#FFBE99" />
                  <line x1="242" y1="11" x2="257" y2="11" stroke="black" stroke-width="2" />
                  <circle cx="270" cy="12" r="11" fill="white" stroke="#262626" stroke-width="2" />
                  <rect width="38" height="12" transform="translate(194 6)" fill="#FFBE99" />
                  <line x1="194" y1="11" x2="226" y2="11" stroke="black" stroke-width="2" />
                  <rect width="38" height="12" transform="translate(146 6)" fill="#FFBE99" />
                  <line x1="146" y1="11" x2="178" y2="11" stroke="black" stroke-width="2" />
                  <rect width="38" height="12" transform="translate(98 6)" fill="#FFBE99" />
                  <line x1="98" y1="11" x2="130" y2="11" stroke="black" stroke-width="2" />
                  <rect width="38" height="12" transform="translate(50 6)" fill="#FFBE99" />
                  <line x1="50" y1="11" x2="82" y2="11" stroke="black" stroke-width="2" />
                  <rect width="24" height="12" transform="translate(16 6)" fill="#FFBE99" />
                  <line x1="16" y1="11" x2="34" y2="11" stroke="black" stroke-width="2" />
                  <circle cx="12" cy="12" r="11" fill="white" stroke="#262626" stroke-width="2" />
                </svg>
                {/*////////////////////////////////////////*/}
                <p className="font-medium text-[16px] 2xl:text-[20px] leading-[150%] text-[#4C4C4D] text-center">Discover our Mission, Values, and our unwavering commitment to providing the best learning experience for your child. Learn about our passionate educators and our engaging approach to early education.</p>
              </div>
              <button className="bg-[#FFDECC] 2xl:text-[20px] cursor-pointer flex items-center justify-center font-medium text-[16px] md:text-[18px] leading-[150%] gap-2.5 w-full border-2 py-4 md:py-[18px] md:px-[180px] rounded-[10px] shadow-[8px_5px_black]">Learn More <Image src={'/Vector (Stroke) (1).png'} width={18} height={21} alt="" /></button>
            </div>
            {/* ************** */}
            <div>
              <div className="w-full bg-white p-10 md:p-15 flex flex-col items-center justify-center gap-15 border-2 rounded-[12px] shadow-[8px_6px_black]">
                <div className="w-full md:w-[613px] flex flex-col items-center justify-center gap-7">
                  <h2 className="font-bold text-[28px] md:text-[34px] leading-[130%] 2xl:text-[48px]">Academics</h2>
                  {/*////////////////////////////////////////*/}
                  <svg className="hidden md:block" width="504" height="24" viewBox="0 0 504 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="58" height="12" transform="translate(427 6)" fill="#FFBE99" />
                    <line x1="427" y1="11" x2="479" y2="11" stroke="black" stroke-width="2" />
                    <circle cx="492" cy="12" r="11" fill="white" stroke="#262626" stroke-width="2" />
                    <rect width="75" height="12" transform="translate(342 6)" fill="#FFBE99" />
                    <line x1="342" y1="11" x2="411" y2="11" stroke="black" stroke-width="2" />
                    <rect width="75" height="12" transform="translate(257 6)" fill="#FFBE99" />
                    <line x1="257" y1="11" x2="326" y2="11" stroke="black" stroke-width="2" />
                    <rect width="75" height="12" transform="translate(172 6)" fill="#FFBE99" />
                    <line x1="172" y1="11" x2="241" y2="11" stroke="black" stroke-width="2" />
                    <rect width="75" height="12" transform="translate(87 6)" fill="#FFBE99" />
                    <line x1="87" y1="11" x2="156" y2="11" stroke="black" stroke-width="2" />
                    <rect width="61" height="12" transform="translate(16 6)" fill="#FFBE99" />
                    <line x1="16" y1="11" x2="71" y2="11" stroke="black" stroke-width="2" />
                    <circle cx="12" cy="12" r="11" fill="white" stroke="#262626" stroke-width="2" />
                  </svg>
                  {/***********responsive drawing******************* */}
                  <svg className="block md:hidden" width="282" height="24" viewBox="0 0 282 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="21" height="12" transform="translate(242 6)" fill="#FFBE99" />
                    <line x1="242" y1="11" x2="257" y2="11" stroke="black" stroke-width="2" />
                    <circle cx="270" cy="12" r="11" fill="white" stroke="#262626" stroke-width="2" />
                    <rect width="38" height="12" transform="translate(194 6)" fill="#FFBE99" />
                    <line x1="194" y1="11" x2="226" y2="11" stroke="black" stroke-width="2" />
                    <rect width="38" height="12" transform="translate(146 6)" fill="#FFBE99" />
                    <line x1="146" y1="11" x2="178" y2="11" stroke="black" stroke-width="2" />
                    <rect width="38" height="12" transform="translate(98 6)" fill="#FFBE99" />
                    <line x1="98" y1="11" x2="130" y2="11" stroke="black" stroke-width="2" />
                    <rect width="38" height="12" transform="translate(50 6)" fill="#FFBE99" />
                    <line x1="50" y1="11" x2="82" y2="11" stroke="black" stroke-width="2" />
                    <rect width="24" height="12" transform="translate(16 6)" fill="#FFBE99" />
                    <line x1="16" y1="11" x2="34" y2="11" stroke="black" stroke-width="2" />
                    <circle cx="12" cy="12" r="11" fill="white" stroke="#262626" stroke-width="2" />
                  </svg>
                  {/*////////////////////////////////////////*/}
                  <p className="font-medium text-[16px] leading-[150%] 2xl:text-[20px] text-[#4C4C4D] text-center">Delve into our comprehensive academic programs designed to stimulate young minds, foster creativity, and encourage a love for learning. Explore our well-rounded curriculum that nurtures both intellectual and social development.</p>
                </div>
                <button className="bg-[#FFDECC] 2xl:text-[20px] cursor-pointer flex items-center justify-center font-medium text-[16px] md:text-[18px] leading-[150%] gap-2.5 w-full border-2 py-4 md:py-[18px] md:px-[180px] rounded-[10px] shadow-[8px_5px_black]">Learn More <Image src={'/Vector (Stroke) (1).png'} width={18} height={21} alt="" /></button>
              </div>
            </div>
          </div>
          {/* ************************************ */}
          <div className="w-full md:w-5/10 flex flex-col gap-10">
            <div className="w-full bg-white p-10 md:p-15 flex flex-col items-center justify-center gap-15 border-2 rounded-[12px] shadow-[8px_6px_black]">
              <div className="w-full md:w-[613px] flex flex-col items-center justify-center gap-7">
                <h2 className="font-bold text-[28px] md:text-[34px] leading-[130%] 2xl:text-[48px]">Student Life</h2>
                {/*////////////////////////////////////////*/}
                <svg className="hidden md:block" width="504" height="24" viewBox="0 0 504 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="58" height="12" transform="translate(427 6)" fill="#FFBE99" />
                  <line x1="427" y1="11" x2="479" y2="11" stroke="black" stroke-width="2" />
                  <circle cx="492" cy="12" r="11" fill="white" stroke="#262626" stroke-width="2" />
                  <rect width="75" height="12" transform="translate(342 6)" fill="#FFBE99" />
                  <line x1="342" y1="11" x2="411" y2="11" stroke="black" stroke-width="2" />
                  <rect width="75" height="12" transform="translate(257 6)" fill="#FFBE99" />
                  <line x1="257" y1="11" x2="326" y2="11" stroke="black" stroke-width="2" />
                  <rect width="75" height="12" transform="translate(172 6)" fill="#FFBE99" />
                  <line x1="172" y1="11" x2="241" y2="11" stroke="black" stroke-width="2" />
                  <rect width="75" height="12" transform="translate(87 6)" fill="#FFBE99" />
                  <line x1="87" y1="11" x2="156" y2="11" stroke="black" stroke-width="2" />
                  <rect width="61" height="12" transform="translate(16 6)" fill="#FFBE99" />
                  <line x1="16" y1="11" x2="71" y2="11" stroke="black" stroke-width="2" />
                  <circle cx="12" cy="12" r="11" fill="white" stroke="#262626" stroke-width="2" />
                </svg>
                {/*responsive drawing*/}
                <svg className="block md:hidden" width="282" height="24" viewBox="0 0 282 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="21" height="12" transform="translate(242 6)" fill="#FFBE99" />
                  <line x1="242" y1="11" x2="257" y2="11" stroke="black" stroke-width="2" />
                  <circle cx="270" cy="12" r="11" fill="white" stroke="#262626" stroke-width="2" />
                  <rect width="38" height="12" transform="translate(194 6)" fill="#FFBE99" />
                  <line x1="194" y1="11" x2="226" y2="11" stroke="black" stroke-width="2" />
                  <rect width="38" height="12" transform="translate(146 6)" fill="#FFBE99" />
                  <line x1="146" y1="11" x2="178" y2="11" stroke="black" stroke-width="2" />
                  <rect width="38" height="12" transform="translate(98 6)" fill="#FFBE99" />
                  <line x1="98" y1="11" x2="130" y2="11" stroke="black" stroke-width="2" />
                  <rect width="38" height="12" transform="translate(50 6)" fill="#FFBE99" />
                  <line x1="50" y1="11" x2="82" y2="11" stroke="black" stroke-width="2" />
                  <rect width="24" height="12" transform="translate(16 6)" fill="#FFBE99" />
                  <line x1="16" y1="11" x2="34" y2="11" stroke="black" stroke-width="2" />
                  <circle cx="12" cy="12" r="11" fill="white" stroke="#262626" stroke-width="2" />
                </svg>
                {/*////////////////////////////////////////*/}
                <p className="font-medium text-[16px] leading-[150%] text-[#4C4C4D] 2xl:text-[20px] text-center">Peek into the vibrant and enriching world of Student Life at Little Learners Academy. Discover the array of extracurricular activities, arts and crafts, sports, and social events that make our school experience truly memorable.</p>
              </div>
              <button className="bg-[#FFDECC] 2xl:text-[20px] cursor-pointer flex items-center justify-center font-medium text-[16px] md:text-[18px] leading-[150%] gap-2.5 w-full border-2 py-4 md:py-[18px] md:px-[180px] rounded-[10px] shadow-[8px_5px_black]">Learn More <Image src={'/Vector (Stroke) (1).png'} width={18} height={21} alt="" /></button>
            </div>
            {/* ****************************** */}
            <div className="w-full bg-white p-10 md:p-15 flex flex-col items-center justify-center gap-15 border-2 rounded-[12px] shadow-[8px_6px_black]">
              <div className="w-full md:w-[613px] flex flex-col items-center justify-center gap-7">
                <h2 className="font-bold text-[28px] md:text-[34px] 2xl:text-[48px] leading-[130%]">Admissions</h2>
                {/*////////////////////////////////////////*/}
                <svg className="hidden md:block" width="504" height="24" viewBox="0 0 504 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="58" height="12" transform="translate(427 6)" fill="#FFBE99" />
                  <line x1="427" y1="11" x2="479" y2="11" stroke="black" stroke-width="2" />
                  <circle cx="492" cy="12" r="11" fill="white" stroke="#262626" stroke-width="2" />
                  <rect width="75" height="12" transform="translate(342 6)" fill="#FFBE99" />
                  <line x1="342" y1="11" x2="411" y2="11" stroke="black" stroke-width="2" />
                  <rect width="75" height="12" transform="translate(257 6)" fill="#FFBE99" />
                  <line x1="257" y1="11" x2="326" y2="11" stroke="black" stroke-width="2" />
                  <rect width="75" height="12" transform="translate(172 6)" fill="#FFBE99" />
                  <line x1="172" y1="11" x2="241" y2="11" stroke="black" stroke-width="2" />
                  <rect width="75" height="12" transform="translate(87 6)" fill="#FFBE99" />
                  <line x1="87" y1="11" x2="156" y2="11" stroke="black" stroke-width="2" />
                  <rect width="61" height="12" transform="translate(16 6)" fill="#FFBE99" />
                  <line x1="16" y1="11" x2="71" y2="11" stroke="black" stroke-width="2" />
                  <circle cx="12" cy="12" r="11" fill="white" stroke="#262626" stroke-width="2" />
                </svg>
                {/*responsive drawing*/}
                <svg className="block md:hidden" width="282" height="24" viewBox="0 0 282 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="21" height="12" transform="translate(242 6)" fill="#FFBE99" />
                  <line x1="242" y1="11" x2="257" y2="11" stroke="black" stroke-width="2" />
                  <circle cx="270" cy="12" r="11" fill="white" stroke="#262626" stroke-width="2" />
                  <rect width="38" height="12" transform="translate(194 6)" fill="#FFBE99" />
                  <line x1="194" y1="11" x2="226" y2="11" stroke="black" stroke-width="2" />
                  <rect width="38" height="12" transform="translate(146 6)" fill="#FFBE99" />
                  <line x1="146" y1="11" x2="178" y2="11" stroke="black" stroke-width="2" />
                  <rect width="38" height="12" transform="translate(98 6)" fill="#FFBE99" />
                  <line x1="98" y1="11" x2="130" y2="11" stroke="black" stroke-width="2" />
                  <rect width="38" height="12" transform="translate(50 6)" fill="#FFBE99" />
                  <line x1="50" y1="11" x2="82" y2="11" stroke="black" stroke-width="2" />
                  <rect width="24" height="12" transform="translate(16 6)" fill="#FFBE99" />
                  <line x1="16" y1="11" x2="34" y2="11" stroke="black" stroke-width="2" />
                  <circle cx="12" cy="12" r="11" fill="white" stroke="#262626" stroke-width="2" />
                </svg>
                {/*////////////////////////////////////////*/}
                <p className="font-medium text-[16px] leading-[150%] text-[#4C4C4D] 2xl:text-[20px]  text-center">Learn about our Enrollment Process and how to secure your child's place at Little Learners Academy. Find information about our admission requirements, application deadlines, and available spaces.</p>
              </div>
              <button className="bg-[#FFDECC] cursor-pointer flex items-center justify-center font-medium text-[16px] 2xl:text-[20px] md:text-[18px] leading-[150%] gap-2.5 w-full border-2 py-4 md:py-[18px] md:px-[180px] rounded-[10px] shadow-[8px_5px_black]">Learn More <Image src={'/Vector (Stroke) (1).png'} width={18} height={21} alt="" /></button>
            </div>
          </div>
          {/********************************* */}
        </div>
      </section >
      {/*footer part*/}
      <Footer />
    </div >
  );
};