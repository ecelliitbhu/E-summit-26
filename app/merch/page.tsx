"use client";
import * as React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import InteractiveBackground from "@/components/InteractiveBackground";
export default function CardWithForm() {
  // return (
  //   <div className="flex justify-center mt-44">
  //     <h1 className="text-6xl m-4 flex justify-center font-semibold sm:py-6">
  //       COMING&nbsp; SOON...
  //     </h1>
  //   </div>
  // );
  return (
    <>
      {/* Interactive Background */}
      <InteractiveBackground/>
      <div className="flex flex-col items-center justify-center w-full min-h-screen pt-36 px-4">
        <div className="text-center">
          <h1
            className="font-bold text-4xl sm:text-6xl md:text-7xl inline-block pb-4 text-center"
            style={{
              background: "linear-gradient(180deg, #F86531, #C42F35, #13324F)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Merchandise
          </h1>
          <p className="text-center text-gray-300 text-lg md:text-xl font-medium mt-1 mb-3">
            E-Summit &apos;27 merchandise to be revealed soon!
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#F86531] text-sm font-semibold mb-6">
            Official E-Summit &apos;26 Merchandise
          </div>
        </div>

        <div className="flex justify-center w-full mb-24">
          <Card className="w-[95%] sm:w-[90%] md:w-[85%] lg:w-[75%] bg-transparent border border-white/30 rounded-2xl overflow-hidden backdrop-blur-sm shadow-2xl">
            <CardContent className="p-4 sm:p-6">
             <div className="w-full flex justify-center">
                <Image
                  unoptimized
                  src="/images/merch.jpeg"
                  alt="Official E-Summit '26 Merchandise"
                  width={1600}
                  height={800}
                  className="w-full max-w-[1200px] h-auto object-contain rounded-lg"
                  priority
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
        {/* Cards Container */}
        {/* <div className="flex flex-wrap lg:flex-nowrap justify-center items-center gap-8 mt-5 lg:mt-5"> */}
        {/* Card 1 */}
        {/* <Card className="w-[90%] sm:w-[48%] md:w-[45%] lg:w-[40%] xl:w-[35%] bg-transparent border border-black bg-white rounded-lg">
            <CardContent>
              <div className="w-full h-[300px] md:h-[400px] lg:h-[450px] overflow-hidden rounded-md">
                <Image
                  unoptimized
                  src="/images/T-Shirt Front.png"
                  alt="E-Summit 2024 Merchandise Front"
                  width={600}
                  height={450}
                  className="w-full h-full object-contain rounded-md"
                />
              </div>
            </CardContent>
          </Card> */}

        {/* Card 2 */}
        {/* <Card className="w-[90%] sm:w-[48%] md:w-[45%] lg:w-[40%] xl:w-[35%] bg-transparent border border-white bg-white rounded-lg">
            <CardContent>
              <div className="w-full h-[300px] md:h-[400px] lg:h-[450px] overflow-hidden rounded-md">
                <Image
                  unoptimized
                  src="/images/T-Shirt Back.png"
                  alt="E-Summit 2024 Merchandise Back"
                  width={600}
                  height={450}
                  className="w-full h-full object-contain rounded-md"
                />
              </div>
            </CardContent>
          </Card> */}
        {/* </div> */}

        {/* Button for redirecting to Google Forms */}
        {/* <Link
          href="https://forms.gle/ybXS7KoaHxqDSkH79"
          target="_blank"
          passHref
        >
          <Button
            className="mt-6 text-sm sm:text-base md:text-lg lg:text-xl px-6 py-3 font-semibold"
            variant={"default"}
            style={{
              background: "linear-gradient(120deg, #F86531, #C42F35, #13324F)",
              color: "white",
              border: "none",
              padding: "0.5rem 1.5rem",
              fontWeight: "bold",
              borderRadius: "0.375rem",
              textAlign: "center",
              cursor: "pointer",
            }}
          >
            Buy Merch
          </Button>
        </Link> */}
//       </div>
//     </>
//   );
// }
