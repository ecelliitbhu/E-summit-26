import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface SJPageProps {
  city?: string;
  date?: string;
}

export default function SJPage({ city, date }: SJPageProps = {}) {
  const logos = [
    {
      src: "/sj2026-startups/Capsule%20Workspace%20Rocket%20Logo.png",
      alt: "Partner Startup 1",
    },
    {
      src: "/sj2026-startups/Untitled%20Design%20(23).png",
      alt: "Partner Startup 2",
    },
    {
      src: "/sj2026-startups/Untitled%20Design%20(24).png",
      alt: "Partner Startup 3",
    },
  ];

  return (
    <div className="min-h-screen mt-20 text-gray-100 bg-[#0A0A0A]">
      <section className="text-center py-20 px-4">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-10">
          <div className="w-full">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 text-[#4FA3E3]">
              Startup Junction 2026 {city ? `- ${city}` : ""}
            </h1>
            <p className="text-xl md:text-2xl text-[#C42F35] mb-6 italic">
              Where Ambition Meets Investment
            </p>
            <p className="text-lg md:text-xl max-w-2xl mx-auto mb-4 text-gray-300">
              An exclusive forum connecting high-potential startups with India’s top
              venture firms - in Bangalore, Delhi, and Mumbai.
            </p>
            <div className="text-lg font-medium mb-6 text-gray-200">
              {city ? (
                <p>
                  Date:{" "}
                  <span className="text-[#F86531] font-semibold">
                    {date || (city.toLowerCase() === "bangalore" ? "December 12, 2026" : "December 5, 2026")}
                  </span>
                </p>
              ) : (
                <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-base md:text-lg">
                  <p>
                    <span className="text-gray-400">Bangalore:</span>{" "}
                    <span className="text-[#F86531] font-semibold">December 12, 2026</span>
                  </p>
                  <span className="hidden sm:inline text-gray-500">•</span>
                  <p>
                    <span className="text-gray-400">Mumbai &amp; Delhi:</span>{" "}
                    <span className="text-[#F86531] font-semibold">December 5, 2026</span>
                  </p>
                </div>
              )}
            </div>

        
            <div className="flex flex-col items-center gap-4">

              <Button
                asChild
                className="px-8 py-3 text-lg font-semibold text-black bg-gradient-to-r from-[#F86531] via-[#C42F35] to-[#13324F] hover:opacity-90 transition-all duration-200"
              >
                <Link
                  href={
                    city
                      ? `/payment?type=startup_junction&city=${city.toLowerCase()}`
                      : "/payment?type=startup_junction"
                  }
                >
                  Register Now
                </Link>
              </Button>

            
              <div className="mt-6 w-full">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 justify-center max-w-3xl mx-auto">

                  {logos.map((lg, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-center bg-[#0f0f0f]/80 border border-[#2b2b2b] rounded-xl p-5 shadow-lg h-44"
                    >
                      <div className="relative w-44 h-24 sm:w-56 sm:h-32">
                        <Image
                          src={lg.src}
                          alt={lg.alt}
                          fill
                          className="object-contain"
                        />
                      </div>
                    </div>
                  ))}

                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
      <section className="py-16 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-8 text-[#4FA3E3]">
          About Startup Junction
        </h2>
        <p className="max-w-3xl mx-auto text-center text-gray-300 mb-8">
          India’s metros are bursting with entrepreneurial energy - but many
          events prioritize quantity over quality. Startup Junction changes the
          game by handpicking founders and investors to foster meaningful,
          sector-focused connections.
        </p>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            { title: "20+ Startups", desc: "Handpicked for relevance and readiness" },
            { title: "10+ VC Firms", desc: "From leading venture ecosystems" },
            { title: "3 Cities", desc: "Bangalore • Delhi • Mumbai" },
          ].map((item, i) => (
            <Card key={i} className="border-[#C42F35]/30 bg-[#121212] shadow-md overflow-hidden">
              <CardContent className="text-center py-10">
                <h3 className="text-2xl font-semibold mb-2 text-[#C42F35]">
                  {item.title}
                </h3>
                <p className="text-gray-300">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      <section className="py-16 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-8 text-[#4FA3E3]">
          The Startup Junction Experience
        </h2>
        <div className="max-w-5xl mx-auto space-y-6 text-gray-300 text-lg leading-relaxed">
          <p>
            Startup Junction 2026 is not just another startup event - it’s a bridge between
            vision and investment.
          </p>
          <p>
            Founders gain real market validation, investor feedback, and direct mentorship.
          </p>
        </div>
      </section>
      <section className="py-16 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-8 text-[#4FA3E3]">
          Why Participate?
        </h2>

        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          <div>
            <h3 className="text-2xl font-semibold mb-3 text-[#C42F35]">For Startups</h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-300">
              <li>Pitch directly to active venture capitalists</li>
              <li>Get real-time feedback and mentorship</li>
              <li>Network with founders and innovators</li>
              <li>Gain visibility among top VC firms</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-3 text-[#F86531]">For Investors</h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-300">
              <li>Discover early-stage ventures</li>
              <li>Explore curated pitch sessions</li>
              <li>Collaborate with other investors</li>
              <li>Build long-term relationships with founders</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="py-16 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-bold mb-8 text-[#4FA3E3]">
          Legacy of Excellence - Powered by E-Cell, IIT BHU
        </h2>

        <div className="max-w-4xl mx-auto">
          <p className="text-gray-300 text-lg leading-relaxed">
            Startup Junction stands on the foundation of E-Cell IIT BHU’s entrepreneurial legacy.
          </p>
        </div>
      </section>

    </div>
  );
}



