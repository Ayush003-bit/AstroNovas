import { StaticImageData } from "next/image";
import BackgroundImg from "../../public/ConsultImg/Astrologer.jpeg";
import Astrologer from "@/public/ConsultImg/Astrologer.jpeg";
import ConsultData from "@/public/ConsultImg/astroconsult.jpg";
import Booking from "@/public/ConsultImg/consultationBooking.jpg"
import Image from "next/image";

export function Consultation() {
  return (
    <div>
      <section className="flex items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8 bg-[url('/ConsultImg/Consultbg1.jpg')] bg-cover bg-center">
        <div className="flex flex-col items-center justify-center gap-4 w-full md:w-[70%] lg:w-[80%] md:gap-8 lg:gap-10 lg:items-start lg:justify-start lg:mt-20">

          <div className="w-[60%]">
            <p className="text-[12px] text-[#D8CBA3] text-center font-semibold md:text-[30px] md:text-[#D8CBA3] md:p-5  lg:text-[60px] lg:text-[#D8CBA3] lg:px-4 lg:py-10">
              Embrace the <br /> Mystical Power <br /> of the Universe
            </p>
            <button className="bg-[#D8CBA3] px-6 py-3 mt-10 text-black rounded-sm"> 
              BOOK A CONSULTATION
            </button>
          </div>

          <div className="lg:absolute lg:top-85 lg:right-40 lg:border-2 lg:border-[#D8CBA3] lg:rounded-t-full lg:px-2 lg:py-2 lg:w-[30%] lg:h-[500px]">
            <Image 
              className="rounded-t-full bg-cover bg-center h-full"
              src={Astrologer}
              alt="astrologer"
            />
          </div>

        </div>
      </section>

      {/* Consultant Data */}

      <div className="bg-[#392C36] flex justify-center items-center">

        <div className="w-[70%] flex justify-center items-center gap-15 py-30">

          <div className=" border-1 border-[#D8CBA3] px-1 py-1">
            <Image 
              className="h-[55vh] w-[20vw] bg-cover bg-center"
              src={ConsultData}
              alt="consultdata"
            />
          </div>



          <div>
            <h1 className="text-[30px] text-[#D8CBA3]">
              Expert Consulting for Smarter <br /> Business Decisions Turning
              Ideas into <br /> Strategies that Drive Real Growth
            </h1>

            <p className="text-[10px] text-white py-8">
              Our experienced consultants help businesses solve complex
              challenges, <br /> improve performance, and unlock new
              opportunities. <br /> We work closely with organizations to
              understand their goals and deliver practical, data-driven
              solutions. <br /> From strategy planning to execution, our focus
              is on creating sustainable success and <br /> long-term value.
            </p>

            <div className="border-2 border-[#D8CBA3] w-[41.5%] px-1 py-1">
              <button className="bg-[#D8CBA3] text-black px-6 py-3 cursor-pointer">
                BOOK A CONSULTATION
              </button>
            </div>

          </div>
        </div>
      </div>


          {/* Booking Consultant */}

            <div className="bg-[#241323] flex justify-center items-center">

                <div className=" w-[80%] flex justify-start items-start py-10 gap-2">
                    <div className="">

                        <h1 className="text-[#D8CBA3] text-[30px]">Grab this amazing freeble now</h1>
                        <p className="text-white text-[10px] py-4">Get expert advice tailored to your Schedule a quick and convenient <br />
                           Take the first step toward the right solution today.</p>

                                 <div className="flex justify-center items-center gap-3">

                                    <div>
                                  <label className="text-white" htmlFor="">Select Date:-</label>
                                  <input className="bg-white" type="date" required  min="min=2026-03-14"/>
                                </div>

                                <div>
                                   
                                   <select name="" id="">

                                    <option value="">Select Day</option>
                                     <option value="Monday">Monday</option>
                                      <option value="Tuesday">Tuesday</option>
                                       <option value="Wednesday">Wednesday</option>
                                        <option value="Thursday">Thursday</option>
                                         <option value="Friday">Friday</option>
                                         <option value="Saturday">Saturday</option>
                                         <option value="Sunday">Sunday</option>


                                   </select>
                                    
                                   
                                </div>

                                <div className="border-1 border-[#D8CBA3] px-1 py-1">
                                     <button className="bg-[#D8CBA3] text-black text-center text-sm px-6 py-3">Book Consultant</button>
                                </div>

                                


                                 </div>

                              </div> 

                              <div>

                                  <Image className="h-[30vh] w-[15vw]" src={Booking} alt="consultant"/>

                                 </div>
                              

                             
                            
                           

                           
                              
                              
                          
                        
                    


                </div>
            </div>


    </div>
  );
}

export default Consultation;
