// // // "use client";
// // // import React, { FunctionComponent, useState } from "react";
// // // import { useSearchParams } from "next/navigation";

// // // interface OwnProps {}

// // // type Props = OwnProps;

// // // const Page: FunctionComponent<Props> = (props) => {
// // //   const searchParams = useSearchParams();
// // //   const initialType = searchParams?.get("type") || "esummit";
// // //   const [type, setType] = useState(initialType);

// // //   const handleToggle = () => {
// // //     setType(type === "esummit" ? "startup_junction" : "esummit");
// // //   };

// // //   return (
// // //     <section className={"w-screen md:mt-14 p-4"}>
// // //       <div className="flex flex-col items-center justify-start w-full min-h-[80vh] pt-6">
// // //         <div className="flex justify-center items-center mb-8">
// // //           <label className="flex items-center cursor-pointer select-none">
// // //             <span
// // //               className={`mr-3 ${
// // //                 type === "esummit" ? "text-blue-500" : "text-white"
// // //               }`}
// // //             >
// // //               E-summit
// // //             </span>
// // //             <div className="relative">
// // //               <input
// // //                 type="checkbox"
// // //                 className="sr-only"
// // //                 checked={type === "startup_junction"}
// // //                 onChange={handleToggle}
// // //               />
// // //               <div className="block bg-gray-700 w-14 h-8 rounded-full shadow-inner"></div>
// // //               <div
// // //                 className={`dot absolute top-1 w-6 h-6 rounded-full transition-transform ${
// // //                   type === "esummit"
// // //                     ? "translate-x-0 bg-white"
// // //                     : "translate-x-6 bg-blue-500"
// // //                 } shadow`}
// // //               ></div>
// // //             </div>
// // //             <span
// // //               className={`ml-3 ${
// // //                 type === "startup_junction" ? "text-blue-500" : "text-white"
// // //               }`}
// // //             >
// // //               Startup Junction
// // //             </span>
// // //           </label>
// // //         </div>
// // //         {type === "esummit" && (
// // //           <iframe
// // //             id="ts-iframe"
// // //             src="https://www.townscript.com/v2/widget/esummit-2026-iitbhu-103000/booking"
// // //             height="600"
// // //             width="80%"
// // //           ></iframe>
// // //         )}
// // //         {type === "startup_junction" && <StartupJunctionForm />}
// // //       </div>
// // //     </section>
// // //   );
// // // };

// // // export default Page;

// // // // -----------------------
// // // // Startup Junction Form
// // // // -----------------------

// // // const eventLabel = "6 Dec 2025 | 3:00 PM IST onwards";

// // // const StartupJunctionForm: React.FC = () => {
// // //   const [step, setStep] = useState<1 | 2 | 3>(1);
// // //   const [ticketCount, setTicketCount] = useState<number>(1);
// // //   const [name, setName] = useState("");
// // //   const [email, setEmail] = useState("");
// // //   const [startupName, setStartupName] = useState("");
// // //   const [phone, setPhone] = useState("");
// // //   const [file, setFile] = useState<File | null>(null);
// // //   const [city, setCity] = useState<string>("");
// // //   const [submitting, setSubmitting] = useState(false);
// // //   const [error, setError] = useState<string | null>(null);

// // //   const increment = () => setTicketCount((c) => Math.min(10, c + 1));
// // //   const decrement = () => setTicketCount((c) => Math.max(1, c - 1));

// // //   const onSubmit = async () => {
// // //     setSubmitting(true);
// // //     setError(null);
// // //     try {
// // //       const form = new FormData();
// // //       form.append("name", name.trim());
// // //       form.append("email", email.trim());
// // //       form.append("startup_name", startupName.trim());
// // //       form.append("phone", phone.trim());
// // //       form.append("city", city.trim());
// // //       form.append("ticket_count", String(ticketCount));
// // //       if (file) form.append("attachment", file);

// // //       const res = await fetch("/api/startup-junction/register", {
// // //         method: "POST",
// // //         body: form,
// // //       });
// // //       const data = await res.json();
// // //       if (!res.ok) throw new Error(data?.error || "Submission failed");
// // //       setStep(3);
// // //     } catch (e: any) {
// // //       setError(e?.message || "Something went wrong");
// // //     } finally {
// // //       setSubmitting(false);
// // //     }
// // //   };

// // //   return (
// // //     <div className="w-full max-w-2xl mx-auto">
// // //       {/* Stepper */}
// // //       <div className="flex items-center justify-between mb-6 w-full">
// // //         <div className="flex items-center">
// // //           <div
// // //             className={`flex items-center justify-center w-9 h-9 rounded-full text-sm font-medium border ${
// // //               step >= 1
// // //                 ? "bg-blue-600 text-white border-blue-600"
// // //                 : "bg-transparent text-white border-gray-600"
// // //             }`}
// // //           >
// // //             1
// // //           </div>
// // //         </div>
// // //         <div
// // //           className={`h-px flex-1 mx-2 ${
// // //             step > 1 ? "bg-blue-600" : "bg-gray-700"
// // //           }`}
// // //         ></div>
// // //         <div className="flex items-center">
// // //           <div
// // //             className={`flex items-center justify-center w-9 h-9 rounded-full text-sm font-medium border ${
// // //               step >= 2
// // //                 ? "bg-blue-600 text-white border-blue-600"
// // //                 : "bg-transparent text-white border-gray-600"
// // //             }`}
// // //           >
// // //             2
// // //           </div>
// // //         </div>
// // //         <div
// // //           className={`h-px flex-1 mx-2 ${
// // //             step > 2 ? "bg-blue-600" : "bg-gray-700"
// // //           }`}
// // //         ></div>
// // //         <div className="flex items-center">
// // //           <div
// // //             className={`flex items-center justify-center w-9 h-9 rounded-full text-sm font-medium border ${
// // //               step >= 3
// // //                 ? "bg-blue-600 text-white border-blue-600"
// // //                 : "bg-transparent text-white border-gray-600"
// // //             }`}
// // //           >
// // //             3
// // //           </div>
// // //         </div>
// // //       </div>

// // //       {/* Step 1: Tickets */}
// // //       {step === 1 && (
// // //         <div className="border border-gray-700 rounded-xl p-5 bg-black/30">
// // //           <div className="flex items-center justify-between">
// // //             <div>
// // //               <h2 className="text-lg font-semibold text-white">
// // //                 Startup Junction Ticket
// // //               </h2>
// // //               <p className="text-sm text-gray-300">{eventLabel}</p>
// // //               <p className="text-sm text-green-400 mt-1">₹999</p>
// // //             </div>
// // //             <div className="flex items-center gap-3">
// // //               <button
// // //                 type="button"
// // //                 onClick={decrement}
// // //                 className="w-8 h-8 rounded-md border border-gray-600 text-white hover:bg-gray-800"
// // //                 aria-label="Decrease quantity"
// // //               >
// // //                 −
// // //               </button>
// // //               <span className="min-w-6 text-center text-white">
// // //                 {ticketCount}
// // //               </span>
// // //               <button
// // //                 type="button"
// // //                 onClick={increment}
// // //                 className="w-8 h-8 rounded-md border border-gray-600 text-white hover:bg-gray-800"
// // //                 aria-label="Increase quantity"
// // //               >
// // //                 +
// // //               </button>
// // //             </div>
// // //           </div>
// // //           <div className="mt-6 flex justify-end">
// // //             <button
// // //               type="button"
// // //               onClick={() => setStep(2)}
// // //               className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60"
// // //               disabled={ticketCount < 1}
// // //             >
// // //               Continue
// // //             </button>
// // //           </div>
// // //         </div>
// // //       )}

// // //       {/* Step 2: Details */}
// // //       {step === 2 && (
// // //         // <div className="border border-gray-700 rounded-xl p-5 bg-black/30">
// // //         //     <h2 className="text-lg font-semibold text-white mb-4">Attendee Details</h2>
// // //         //     <div className="grid grid-cols-1 gap-4">
// // //         //         <div>
// // //         //             <label className="block text-sm text-gray-300 mb-1">Name</label>
// // //         //             <input
// // //         //                 value={name}
// // //         //                 onChange={(e) => setName(e.target.value)}
// // //         //                 className="w-full px-3 py-2 rounded-md bg-transparent border border-gray-600 text-white focus:outline-none focus:ring-1 focus:ring-blue-600"
// // //         //                 placeholder="Your full name"
// // //         //             />
// // //         //         </div>
// // //         //         <div>
// // //         //             <label className="block text-sm text-gray-300 mb-1">Email</label>
// // //         //             <input
// // //         //                 type="email"
// // //         //                 value={email}
// // //         //                 onChange={(e) => setEmail(e.target.value)}
// // //         //                 className="w-full px-3 py-2 rounded-md bg-transparent border border-gray-600 text-white focus:outline-none focus:ring-1 focus:ring-blue-600"
// // //         //                 placeholder="you@example.com"
// // //         //             />
// // //         //         </div>
// // //         //         <div>
// // //         //             <label className="block text-sm text-gray-300 mb-1">Startup Name</label>
// // //         //             <input
// // //         //                 value={startupName}
// // //         //                 onChange={(e) => setStartupName(e.target.value)}
// // //         //                 className="w-full px-3 py-2 rounded-md bg-transparent border border-gray-600 text-white focus:outline-none focus:ring-1 focus:ring-blue-600"
// // //         //                 placeholder="Your startup"
// // //         //             />
// // //         //         </div>
// // //         //         <div>
// // //         //             <label className="block text-sm text-gray-300 mb-1">Phone Number</label>
// // //         //             <input
// // //         //                 value={phone}
// // //         //                 onChange={(e) => setPhone(e.target.value)}
// // //         //                 className="w-full px-3 py-2 rounded-md bg-transparent border border-gray-600 text-white focus:outline-none focus:ring-1 focus:ring-blue-600"
// // //         //                 placeholder="e.g. +91 98765 43210"
// // //         //             />
// // //         //         </div>
// // //         //         <div>
// // //         //             <label className="block text-sm text-gray-300 mb-1">City</label>
// // //         //             <select
// // //         //                 value={city}
// // //         //                 onChange={(e) => setCity(e.target.value)}
// // //         //                 className="w-full px-3 py-2 rounded-md bg-transparent border border-gray-600 text-white focus:outline-none focus:ring-1 focus:ring-blue-600"
// // //         //             >
// // //         //                 <option value="" disabled>
// // //         //                     Select city
// // //         //                 </option>
// // //         //                 <option value="Bangalore">Bangalore</option>
// // //         //                 <option value="Mumbai">Mumbai</option>
// // //         //                 <option value="Delhi">Delhi</option>
// // //         //             </select>
// // //         //         </div>
// // //         //         <div>
// // //         //             <label className="block text-sm text-gray-300 mb-1">Attachment (optional)</label>
// // //         //             <input
// // //         //                 type="file"
// // //         //                 accept="image/*,application/pdf"
// // //         //                 onChange={(e) => setFile(e.target.files?.[0] || null)}
// // //         //                 className="w-full text-sm text-gray-300 file:mr-3 file:px-3 file:py-2 file:rounded-md file:border-0 file:bg-gray-700 file:text-white hover:file:bg-gray-600"
// // //         //             />
// // //         //             <p className="text-xs text-gray-400 mt-1">Upload pitch deck, logo, or any supporting file (PDF/JPG/PNG).</p>
// // //         //         </div>
// // //         //     </div>
// // //         //     {error && <p className="text-sm text-red-400 mt-3">{error}</p>}
// // //         //     <div className="mt-6 flex items-center justify-between">
// // //         //         <button type="button" onClick={() => setStep(1)} className="px-4 py-2 rounded-md border border-gray-600 text-white hover:bg-gray-800">
// // //         //             Back
// // //         //         </button>
// // //         //         <button
// // //         //             type="button"
// // //         //             onClick={onSubmit}
// // //         //             disabled={submitting || !name || !email || !startupName || !phone || !city}
// // //         //             className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60"
// // //         //         >
// // //         //             {submitting ? "Submitting…" : "Submit"}
// // //         //         </button>
// // //         //     </div>
// // //         // </div>

// // //         <div className="flex flex-col items-center text-center border border-yellow-500/20 bg-black/40 rounded-2xl p-8 w-full">
// // //           <div className="text-5xl mb-4">😕</div>

// // //           <div className="font-extrabold text-2xl bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent tracking-wide">
// // //             Registration Closed
// // //           </div>

// // //           <div className="text-gray-400 text-sm mt-1">
// // //             Sorry, registrations are no longer available.
// // //           </div>

// // //           <hr className="w-full border-yellow-500/10 my-6" />
// // //         </div>
// // //       )}
// // //       {/* Step 3: Success */}
// // //       {step === 3 && (
// // //         <div className="border border-gray-700 rounded-xl p-8 bg-black/30 text-center">
// // //           <h2 className="text-xl font-semibold text-white">
// // //             Registration received
// // //           </h2>
// // //           <p className="text-gray-300 mt-2">
// // //             {"You've registered"} {ticketCount} ticket
// // //             {ticketCount > 1 ? "s" : ""} for Startup Junction.
// // //           </p>
// // //           <p className="text-gray-400 mt-1">Event: {eventLabel}</p>
// // //           <p className="text-gray-400 mt-1">We will contact you soon.</p>
// // //           <div className="mt-6">
// // //             <button
// // //               type="button"
// // //               onClick={() => {
// // //                 // reset minimal state to allow another submission
// // //                 setStep(1);
// // //                 setTicketCount(1);
// // //                 setName("");
// // //                 setEmail("");
// // //                 setStartupName("");
// // //                 setPhone("");
// // //                 setFile(null);
// // //                 setError(null);
// // //               }}
// // //               className="px-4 py-2 rounded-md border border-gray-600 text-white hover:bg-gray-800"
// // //             >
// // //               Register another
// // //             </button>
// // //           </div>
// // //         </div>
// // //       )}
// // //     </div>
// // //   );
// // // };
// // "use client";

// // import React, { FunctionComponent, useState } from "react";
// // import { useSearchParams } from "next/navigation";

// // interface OwnProps {}

// // type Props = OwnProps;

// // const Page: FunctionComponent<Props> = (props) => {
// //   const searchParams = useSearchParams();
// //   const initialType = searchParams?.get("type") || "esummit";
// //   const [type, setType] = useState(initialType);

// //   const handleToggle = () => {
// //     setType(type === "esummit" ? "startup_junction" : "esummit");
// //   };

// //   return (
// //     <section className={"w-screen md:mt-14 p-4"}>
// //       <div className="flex flex-col items-center justify-start w-full min-h-[80vh] pt-6">
// //         <div className="flex justify-center items-center mb-8">
// //           <label className="flex items-center cursor-pointer select-none">
// //             <span
// //               className={`mr-3 ${
// //                 type === "esummit" ? "text-blue-500" : "text-white"
// //               }`}
// //             >
// //               E-summit
// //             </span>
// //             <div className="relative">
// //               <input
// //                 type="checkbox"
// //                 className="sr-only"
// //                 checked={type === "startup_junction"}
// //                 onChange={handleToggle}
// //               />
// //               <div className="block bg-gray-700 w-14 h-8 rounded-full shadow-inner"></div>
// //               <div
// //                 className={`dot absolute top-1 w-6 h-6 rounded-full transition-transform ${
// //                   type === "esummit"
// //                     ? "translate-x-0 bg-white"
// //                     : "translate-x-6 bg-blue-500"
// //                 } shadow`}
// //               ></div>
// //             </div>
// //             <span
// //               className={`ml-3 ${
// //                 type === "startup_junction" ? "text-blue-500" : "text-white"
// //               }`}
// //             >
// //               Startup Junction
// //             </span>
// //           </label>
// //         </div>
// //         {type === "esummit" && (
// //           <>
// //             <iframe
// //               id="ts-iframe"
// //               src="https://www.townscript.com/v2/widget/esummit-2026-iitbhu-103000/booking"
// //               height="600"
// //               width="80%"
// //             ></iframe>
// //             <div className="flex flex-col mt-10 gap-10">
// //               <div className="flex gap-10">
// //                 <TicketCard
// //                   title="E Summit'27 - Silver Pass"
// //                   info_div_classes="silver"
// //                   features={[
// //                     "Hospitality Kit",
// //                     "Keynote Speaker Session",
// //                     "Fireside Chat with Founders",
// //                     "Networking at Startup Expo",
// //                     "Events and competitions",
// //                     "Access to Panel Discussions",
// //                   ]}
// //                 />
// //                 <TicketCard
// //                   title="E Summit'27 - Gold Pass"
// //                   info_div_classes="gold"
// //                   features={[
// //                     "Hospitality Kit",
// //                     "Keynote Speaker Session",
// //                     "Fireside Chat with Founders",
// //                     "Networking at Startup Expo",
// //                     "Events and competitions",
// //                     "Access to Panel Discussions",
// //                   ]}
// //                 />
// //               </div>

// //               <div className="mx-auto">
// //                 <TicketCard
// //                   title="E Summit'27 - Diamond Pass"
// //                   info_div_classes="diamond"
// //                   features={[
// //                     "Hospitality Kit",
// //                     "Keynote Speaker Session",
// //                     "Fireside Chat with Founders",
// //                     "Networking at Startup Expo",
// //                     "Events and competitions",
// //                     "Access to Panel Discussions",
// //                   ]}
// //                 />
// //               </div>
// //             </div>
// //           </>
// //         )}
// //         {type === "startup_junction" && <StartupJunctionForm />}
// //       </div>
// //       {/* <div className="flex gap-6">
// //         <TicketCard
// //           title="E Summit'27 - Silver Pass"
// //           info_div_classes="silver"
// //           features={[
// //             "Hospitality Kit",
// //             "Keynote Speaker Session",
// //             "Fireside Chat with Founders",
// //             "Networking at Startup Expo",
// //             "Events and competitions",
// //             "Access to Panel Discussions",
// //           ]}
// //         />
// //         <TicketCard
// //           title="E Summit'27 - Diamond Pass"
// //           info_div_classes="diamond"
// //           features={[
// //             "Hospitality Kit",
// //             "Keynote Speaker Session",
// //             "Fireside Chat with Founders",
// //             "Networking at Startup Expo",
// //             "Events and competitions",
// //             "Access to Panel Discussions",
// //           ]}
// //         />
// //         <TicketCard
// //           title="E Summit'27 - Gold Pass"
// //           info_div_classes="gold"
// //           features={[
// //             "Hospitality Kit",
// //             "Keynote Speaker Session",
// //             "Fireside Chat with Founders",
// //             "Networking at Startup Expo",
// //             "Events and competitions",
// //             "Access to Panel Discussions",
// //           ]}
// //         />
// //       </div> */}
// //     </section>
// //   );
// // };

// // // -----------------------
// // // Startup Junction Form
// // // -----------------------

// // const eventLabel = "6 Dec 2025 | 3:00 PM IST onwards";

// // const StartupJunctionForm: React.FC = () => {
// //   const [step, setStep] = useState<1 | 2 | 3>(1);
// //   const [ticketCount, setTicketCount] = useState<number>(1);
// //   const [name, setName] = useState("");
// //   const [email, setEmail] = useState("");
// //   const [startupName, setStartupName] = useState("");
// //   const [phone, setPhone] = useState("");
// //   const [file, setFile] = useState<File | null>(null);
// //   const [city, setCity] = useState<string>("");
// //   const [submitting, setSubmitting] = useState(false);
// //   const [error, setError] = useState<string | null>(null);

// //   const increment = () => setTicketCount((c) => Math.min(10, c + 1));
// //   const decrement = () => setTicketCount((c) => Math.max(1, c - 1));

// //   const onSubmit = async () => {
// //     setSubmitting(true);
// //     setError(null);
// //     try {
// //       const form = new FormData();
// //       form.append("name", name.trim());
// //       form.append("email", email.trim());
// //       form.append("startup_name", startupName.trim());
// //       form.append("phone", phone.trim());
// //       form.append("city", city.trim());
// //       form.append("ticket_count", String(ticketCount));
// //       if (file) form.append("attachment", file);

// //       const res = await fetch("/api/startup-junction/register", {
// //         method: "POST",
// //         body: form,
// //       });
// //       const data = await res.json();
// //       if (!res.ok) throw new Error(data?.error || "Submission failed");
// //       setStep(3);
// //     } catch (e: any) {
// //       setError(e?.message || "Something went wrong");
// //     } finally {
// //       setSubmitting(false);
// //     }
// //   };

// //   return (
// //     <div className="w-full max-w-2xl mx-auto">
// //       {/* Stepper */}
// //       <div className="flex items-center justify-between mb-6 w-full">
// //         <div className="flex items-center">
// //           <div
// //             className={`flex items-center justify-center w-9 h-9 rounded-full text-sm font-medium border ${
// //               step >= 1
// //                 ? "bg-blue-600 text-white border-blue-600"
// //                 : "bg-transparent text-white border-gray-600"
// //             }`}
// //           >
// //             1
// //           </div>
// //         </div>
// //         <div
// //           className={`h-px flex-1 mx-2 ${
// //             step > 1 ? "bg-blue-600" : "bg-gray-700"
// //           }`}
// //         ></div>
// //         <div className="flex items-center">
// //           <div
// //             className={`flex items-center justify-center w-9 h-9 rounded-full text-sm font-medium border ${
// //               step >= 2
// //                 ? "bg-blue-600 text-white border-blue-600"
// //                 : "bg-transparent text-white border-gray-600"
// //             }`}
// //           >
// //             2
// //           </div>
// //         </div>
// //         <div
// //           className={`h-px flex-1 mx-2 ${
// //             step > 2 ? "bg-blue-600" : "bg-gray-700"
// //           }`}
// //         ></div>
// //         <div className="flex items-center">
// //           <div
// //             className={`flex items-center justify-center w-9 h-9 rounded-full text-sm font-medium border ${
// //               step >= 3
// //                 ? "bg-blue-600 text-white border-blue-600"
// //                 : "bg-transparent text-white border-gray-600"
// //             }`}
// //           >
// //             3
// //           </div>
// //         </div>
// //       </div>

// //       {/* Step 2: Registration closed */}
// //       {step === 2 && (
// //         <div className="flex flex-col items-center text-center border border-yellow-500/20 bg-black/40 rounded-2xl p-8 w-full">
// //           <div className="text-5xl mb-4">😕</div>

// //           <div className="font-extrabold text-2xl bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent tracking-wide">
// //             Registration Closed
// //           </div>

// //           <div className="text-gray-400 text-sm mt-1">
// //             Sorry, registrations are no longer available.
// //           </div>

// //           <hr className="w-full border-yellow-500/10 my-6" />
// //         </div>
// //       )}

// //       {/* Step 3: Success */}
// //       {step === 3 && (
// //         <div className="border border-gray-700 rounded-xl p-8 bg-black/30 text-center">
// //           <h2 className="text-xl font-semibold text-white">
// //             Registration received
// //           </h2>
// //           <p className="text-gray-300 mt-2">
// //             {"You've registered"} {ticketCount} ticket
// //             {ticketCount > 1 ? "s" : ""} for Startup Junction.
// //           </p>
// //           <p className="text-gray-400 mt-1">Event: {eventLabel}</p>
// //           <p className="text-gray-400 mt-1">We will contact you soon.</p>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // // -----------------------
// // // REQUIRED WRAPPER FOR NEXT.JS
// // // -----------------------

// // function PageWrapper() {
// //   return (
// //     <Suspense>
// //       <Page />
// //     </Suspense>
// //   );
// // }

// // export default PageWrapper;

// // export const dynamic = "force-dynamic";
// // export const fetchCache = "force-no-store";

// "use client";
// import React, { FunctionComponent, useState } from "react";
// import { useSearchParams } from "next/navigation";
// import TicketCard from "./TicketCard";
// interface OwnProps {}

// type Props = OwnProps;

// const Page: FunctionComponent<Props> = (props) => {
//   const searchParams = useSearchParams();
//   const initialType = searchParams?.get("type") || "esummit";
//   const [type, setType] = useState(initialType);

//   const handleToggle = () => {
//     setType(type === "esummit" ? "startup_junction" : "esummit");
//   };

//   return (
//     <section className={"w-screen md:mt-14 p-4"}>
//       <div className="flex flex-col items-center justify-start w-full min-h-[80vh] pt-6">
//         <div className="flex justify-center items-center mb-8">
//           <label className="flex items-center cursor-pointer select-none">
//             <span
//               className={`mr-3 ${
//                 type === "esummit" ? "text-blue-500" : "text-white"
//               }`}
//             >
//               E-summit
//             </span>
//             <div className="relative">
//               <input
//                 type="checkbox"
//                 className="sr-only"
//                 checked={type === "startup_junction"}
//                 onChange={handleToggle}
//               />
//               <div className="block bg-gray-700 w-14 h-8 rounded-full shadow-inner"></div>
//               <div
//                 className={`dot absolute top-1 w-6 h-6 rounded-full transition-transform ${
//                   type === "esummit"
//                     ? "translate-x-0 bg-white"
//                     : "translate-x-6 bg-blue-500"
//                 } shadow`}
//               ></div>
//             </div>
//             <span
//               className={`ml-3 ${
//                 type === "startup_junction" ? "text-blue-500" : "text-white"
//               }`}
//             >
//               Startup Junction
//             </span>
//           </label>
//         </div>
//         {type === "esummit" && (
//           <>
//             <iframe
//               id="ts-iframe"
//               src="https://www.townscript.com/v2/widget/esummit-2026-iitbhu-103000/booking"
//               height="600"
//               width="80%"
//             ></iframe>
//             <div className="flex flex-col mt-10 gap-10">
//               <div className="flex gap-10">
//                 <TicketCard
//                   title="E Summit'27 - Silver Pass"
//                   info_div_classes="silver"
//                   features={[
//                     "Hospitality Kit",
//                     "Keynote Speaker Session",
//                     "Fireside Chat with Founders",
//                     "Networking at Startup Expo",
//                     "Events and competitions",
//                     "Access to Panel Discussions",
//                   ]}
//                 />
//                 <TicketCard
//                   title="E Summit'27 - Gold Pass"
//                   info_div_classes="gold"
//                   features={[
//                     "Hospitality Kit",
//                     "Keynote Speaker Session",
//                     "Fireside Chat with Founders",
//                     "Networking at Startup Expo",
//                     "Events and competitions",
//                     "Access to Panel Discussions",
//                   ]}
//                 />
//               </div>

//               <div className="mx-auto">
//                 <TicketCard
//                   title="E Summit'27 - Diamond Pass"
//                   info_div_classes="diamond"
//                   features={[
//                     "Hospitality Kit",
//                     "Keynote Speaker Session",
//                     "Fireside Chat with Founders",
//                     "Networking at Startup Expo",
//                     "Events and competitions",
//                     "Access to Panel Discussions",
//                   ]}
//                 />
//               </div>
//             </div>
//           </>
//         )}
//         {type === "startup_junction" && <StartupJunctionForm />}
//       </div>
//       {/* <div className="flex gap-6">
//         <TicketCard
//           title="E Summit'27 - Silver Pass"
//           info_div_classes="silver"
//           features={[
//             "Hospitality Kit",
//             "Keynote Speaker Session",
//             "Fireside Chat with Founders",
//             "Networking at Startup Expo",
//             "Events and competitions",
//             "Access to Panel Discussions",
//           ]}
//         />
//         <TicketCard
//           title="E Summit'27 - Diamond Pass"
//           info_div_classes="diamond"
//           features={[
//             "Hospitality Kit",
//             "Keynote Speaker Session",
//             "Fireside Chat with Founders",
//             "Networking at Startup Expo",
//             "Events and competitions",
//             "Access to Panel Discussions",
//           ]}
//         />
//         <TicketCard
//           title="E Summit'27 - Gold Pass"
//           info_div_classes="gold"
//           features={[
//             "Hospitality Kit",
//             "Keynote Speaker Session",
//             "Fireside Chat with Founders",
//             "Networking at Startup Expo",
//             "Events and competitions",
//             "Access to Panel Discussions",
//           ]}
//         />
//       </div> */}
//     </section>
//   );
// };

// export default Page;

// // -----------------------
// // Startup Junction Form
// // -----------------------

// const eventLabel = "6 Dec 2025 | 3:00 PM IST onwards";

// const StartupJunctionForm: React.FC = () => {
//   const [step, setStep] = useState<1 | 2 | 3>(1);
//   const [ticketCount, setTicketCount] = useState<number>(1);
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [startupName, setStartupName] = useState("");
//   const [phone, setPhone] = useState("");
//   const [file, setFile] = useState<File | null>(null);
//   const [city, setCity] = useState<string>("");
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const increment = () => setTicketCount((c) => Math.min(10, c + 1));
//   const decrement = () => setTicketCount((c) => Math.max(1, c - 1));

//   const onSubmit = async () => {
//     setSubmitting(true);
//     setError(null);
//     try {
//       const form = new FormData();
//       form.append("name", name.trim());
//       form.append("email", email.trim());
//       form.append("startup_name", startupName.trim());
//       form.append("phone", phone.trim());
//       form.append("city", city.trim());
//       form.append("ticket_count", String(ticketCount));
//       if (file) form.append("attachment", file);

//       const res = await fetch("/api/startup-junction/register", {
//         method: "POST",
//         body: form,
//       });
//       const data = await res.json();
//       if (!res.ok) throw new Error(data?.error || "Submission failed");
//       setStep(3);
//     } catch (e: any) {
//       setError(e?.message || "Something went wrong");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div className="w-full max-w-2xl mx-auto">
//       {/* Stepper */}
//       <div className="flex items-center justify-between mb-6 w-full">
//         <div className="flex items-center">
//           <div
//             className={`flex items-center justify-center w-9 h-9 rounded-full text-sm font-medium border ${
//               step >= 1
//                 ? "bg-blue-600 text-white border-blue-600"
//                 : "bg-transparent text-white border-gray-600"
//             }`}
//           >
//             1
//           </div>
//         </div>
//         <div
//           className={`h-px flex-1 mx-2 ${
//             step > 1 ? "bg-blue-600" : "bg-gray-700"
//           }`}
//         ></div>
//         <div className="flex items-center">
//           <div
//             className={`flex items-center justify-center w-9 h-9 rounded-full text-sm font-medium border ${
//               step >= 2
//                 ? "bg-blue-600 text-white border-blue-600"
//                 : "bg-transparent text-white border-gray-600"
//             }`}
//           >
//             2
//           </div>
//         </div>
//         <div
//           className={`h-px flex-1 mx-2 ${
//             step > 2 ? "bg-blue-600" : "bg-gray-700"
//           }`}
//         ></div>
//         <div className="flex items-center">
//           <div
//             className={`flex items-center justify-center w-9 h-9 rounded-full text-sm font-medium border ${
//               step >= 3
//                 ? "bg-blue-600 text-white border-blue-600"
//                 : "bg-transparent text-white border-gray-600"
//             }`}
//           >
//             3
//           </div>
//         </div>
//       </div>

//       {/* Step 1: Tickets */}
//       {step === 1 && (
//         <div className="border border-gray-700 rounded-xl p-5 bg-black/30">
//           <div className="flex items-center justify-between">
//             <div>
//               <h2 className="text-lg font-semibold text-white">
//                 Startup Junction Ticket
//               </h2>
//               <p className="text-sm text-gray-300">{eventLabel}</p>
//               <p className="text-sm text-green-400 mt-1">₹999</p>
//             </div>
//             <div className="flex items-center gap-3">
//               <button
//                 type="button"
//                 onClick={decrement}
//                 className="w-8 h-8 rounded-md border border-gray-600 text-white hover:bg-gray-800"
//                 aria-label="Decrease quantity"
//               >
//                 −
//               </button>
//               <span className="min-w-6 text-center text-white">
//                 {ticketCount}
//               </span>
//               <button
//                 type="button"
//                 onClick={increment}
//                 className="w-8 h-8 rounded-md border border-gray-600 text-white hover:bg-gray-800"
//                 aria-label="Increase quantity"
//               >
//                 +
//               </button>
//             </div>
//           </div>
//           <div className="mt-6 flex justify-end">
//             <button
//               type="button"
//               onClick={() => setStep(2)}
//               className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60"
//               disabled={ticketCount < 1}
//             >
//               Continue
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Step 2: Details */}
//       {step === 2 && (
//         // <div className="border border-gray-700 rounded-xl p-5 bg-black/30">
//         //     <h2 className="text-lg font-semibold text-white mb-4">Attendee Details</h2>
//         //     <div className="grid grid-cols-1 gap-4">
//         //         <div>
//         //             <label className="block text-sm text-gray-300 mb-1">Name</label>
//         //             <input
//         //                 value={name}
//         //                 onChange={(e) => setName(e.target.value)}
//         //                 className="w-full px-3 py-2 rounded-md bg-transparent border border-gray-600 text-white focus:outline-none focus:ring-1 focus:ring-blue-600"
//         //                 placeholder="Your full name"
//         //             />
//         //         </div>
//         //         <div>
//         //             <label className="block text-sm text-gray-300 mb-1">Email</label>
//         //             <input
//         //                 type="email"
//         //                 value={email}
//         //                 onChange={(e) => setEmail(e.target.value)}
//         //                 className="w-full px-3 py-2 rounded-md bg-transparent border border-gray-600 text-white focus:outline-none focus:ring-1 focus:ring-blue-600"
//         //                 placeholder="you@example.com"
//         //             />
//         //         </div>
//         //         <div>
//         //             <label className="block text-sm text-gray-300 mb-1">Startup Name</label>
//         //             <input
//         //                 value={startupName}
//         //                 onChange={(e) => setStartupName(e.target.value)}
//         //                 className="w-full px-3 py-2 rounded-md bg-transparent border border-gray-600 text-white focus:outline-none focus:ring-1 focus:ring-blue-600"
//         //                 placeholder="Your startup"
//         //             />
//         //         </div>
//         //         <div>
//         //             <label className="block text-sm text-gray-300 mb-1">Phone Number</label>
//         //             <input
//         //                 value={phone}
//         //                 onChange={(e) => setPhone(e.target.value)}
//         //                 className="w-full px-3 py-2 rounded-md bg-transparent border border-gray-600 text-white focus:outline-none focus:ring-1 focus:ring-blue-600"
//         //                 placeholder="e.g. +91 98765 43210"
//         //             />
//         //         </div>
//         //         <div>
//         //             <label className="block text-sm text-gray-300 mb-1">City</label>
//         //             <select
//         //                 value={city}
//         //                 onChange={(e) => setCity(e.target.value)}
//         //                 className="w-full px-3 py-2 rounded-md bg-transparent border border-gray-600 text-white focus:outline-none focus:ring-1 focus:ring-blue-600"
//         //             >
//         //                 <option value="" disabled>
//         //                     Select city
//         //                 </option>
//         //                 <option value="Bangalore">Bangalore</option>
//         //                 <option value="Mumbai">Mumbai</option>
//         //                 <option value="Delhi">Delhi</option>
//         //             </select>
//         //         </div>
//         //         <div>
//         //             <label className="block text-sm text-gray-300 mb-1">Attachment (optional)</label>
//         //             <input
//         //                 type="file"
//         //                 accept="image/*,application/pdf"
//         //                 onChange={(e) => setFile(e.target.files?.[0] || null)}
//         //                 className="w-full text-sm text-gray-300 file:mr-3 file:px-3 file:py-2 file:rounded-md file:border-0 file:bg-gray-700 file:text-white hover:file:bg-gray-600"
//         //             />
//         //             <p className="text-xs text-gray-400 mt-1">Upload pitch deck, logo, or any supporting file (PDF/JPG/PNG).</p>
//         //         </div>
//         //     </div>
//         //     {error && <p className="text-sm text-red-400 mt-3">{error}</p>}
//         //     <div className="mt-6 flex items-center justify-between">
//         //         <button type="button" onClick={() => setStep(1)} className="px-4 py-2 rounded-md border border-gray-600 text-white hover:bg-gray-800">
//         //             Back
//         //         </button>
//         //         <button
//         //             type="button"
//         //             onClick={onSubmit}
//         //             disabled={submitting || !name || !email || !startupName || !phone || !city}
//         //             className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60"
//         //         >
//         //             {submitting ? "Submitting…" : "Submit"}
//         //         </button>
//         //     </div>
//         // </div>

//         <div className="flex flex-col items-center text-center border border-yellow-500/20 bg-black/40 rounded-2xl p-8 w-full">
//           <div className="text-5xl mb-4">😕</div>

//           <div className="font-extrabold text-2xl bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent tracking-wide">
//             Registration Closed
//           </div>

//           <div className="text-gray-400 text-sm mt-1">
//             Sorry, registrations are no longer available.
//           </div>

//           <hr className="w-full border-yellow-500/10 my-6" />
//         </div>
//       )}
//       {/* Step 3: Success */}
//       {step === 3 && (
//         <div className="border border-gray-700 rounded-xl p-8 bg-black/30 text-center">
//           <h2 className="text-xl font-semibold text-white">
//             Registration received
//           </h2>
//           <p className="text-gray-300 mt-2">
//             {"You've registered"} {ticketCount} ticket
//             {ticketCount > 1 ? "s" : ""} for Startup Junction.
//           </p>
//           <p className="text-gray-400 mt-1">Event: {eventLabel}</p>
//           <p className="text-gray-400 mt-1">We will contact you soon.</p>
//           <div className="mt-6">
//             <button
//               type="button"
//               onClick={() => {
//                 // reset minimal state to allow another submission
//                 setStep(1);
//                 setTicketCount(1);
//                 setName("");
//                 setEmail("");
//                 setStartupName("");
//                 setPhone("");
//                 setFile(null);
//                 setError(null);
//               }}
//               className="px-4 py-2 rounded-md border border-gray-600 text-white hover:bg-gray-800"
//             >
//               Register another
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// to fix build errors---- do check
"use client";

import React, { Suspense, useState, FunctionComponent } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import PassCard from "../../components/ui/TicketCard";
import Link from "next/link";
import "./../pass/pass.css";
import { useESummitAuth } from "@/context/ESummitAuthContext";
import KonfHubButton from "@/components/KonfHubButton";
import { Button } from "@/components/ui/button";
import { LogIn, UserCheck, ShieldCheck, Ticket } from "lucide-react";

// -----------------------------
// INTERNAL PAGE CONTENT
// -----------------------------
const PageContent: FunctionComponent = () => {
	const searchParams = useSearchParams();
	const router = useRouter();
	const initialType = searchParams?.get("type") || "esummit";
	const [type, setType] = useState(initialType);
	const initialCity = (searchParams?.get("city")?.toLowerCase() as "mumbai" | "delhi" | "bangalore") || "mumbai";
	const [sjCity, setSjCity] = useState<"mumbai" | "delhi" | "bangalore">(
		initialCity === "bangalore" || initialCity === "delhi" || initialCity === "mumbai" ? initialCity : "mumbai"
	);
	const {
		isAuthenticated,
		hasProfile,
		login,
		status: authStatus,
	} = useESummitAuth();

	const tabs = [
		{ key: "esummit", label: "E-Summit" },
		{ key: "esummit_startups", label: "E-Summit for Startups" },
		{ key: "startup_junction", label: "Startup Junction" },
	];

	const startupJunctionCities = {
		mumbai: {
			label: "Mumbai",
			date: "December 5, 2026",
			title: "Register for Startup Junction Mumbai 2026",
			src: "https://konfhub.com/widget/id/688c7c96-f2b8-442d-9c70-623f6339ba0c",
		},
		delhi: {
			label: "Delhi",
			date: "December 5, 2026",
			title: "Register for Startup Junction 2026 - Delhi",
			src: "https://konfhub.com/widget/id/1718d205-1c7e-416e-8c0a-7fb8da60d486",
		},
		bangalore: {
			label: "Bangalore",
			date: "December 12, 2026",
			title: "Register for Startup Junction 2026 - Bangalore",
			src: "https://konfhub.com/widget/id/3b083cd9-9091-4109-80b4-f2e25c28508f",
		},
	} as const;

	return (
		<section className="w-screen md:mt-14 p-4">
			<div className="flex flex-col items-center justify-start w-full min-h-[80vh] pt-6">
				{/* ---------------- TABS ---------------- */}
				<div className="flex gap-2 mt-14 mb-7 bg-gray-900/70 border border-gray-700 rounded-xl p-1">
					{tabs.map((tab) => {
						const active = type === tab.key;
						return (
							<button
								key={tab.key}
								onClick={() => setType(tab.key)}
								className={`
                  px-4 py-2 rounded-lg text-sm font-medium transition-all
                  ${
						active
							? "bg-gray-900 text-white shadow"
							: "text-gray-300 hover:text-white hover:bg-gray-800"
					}
                `}
							>
								{tab.label}
							</button>
						);
					})}
				</div>

				{/* -------------- E-SUMMIT BOOKINGS -------------- */}
				{(type === "esummit" || type === "esummit_startups") && (
					<>
						{/* KonfHub Registration Widget */}
						{type === "esummit" && (
							<>
								<div className="w-full max-w-2xl flex flex-col items-center justify-center mb-16 px-4">
									{authStatus === "loading" ? (
										<div className="flex items-center gap-3 py-10 text-gray-400">
											<div className="w-6 h-6 border-2 border-[#F86531] border-t-transparent rounded-full animate-spin" />
											Checking account status...
										</div>
									) : !isAuthenticated ? (
										<div className="w-full bg-black/60 border border-white/10 rounded-3xl p-8 backdrop-blur-xl text-center shadow-2xl">
											<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F86531]/10 border border-[#F86531]/30 text-[#F86531] text-xs font-semibold mb-4">
												<LogIn className="w-3.5 h-3.5" />
												Login Required
											</div>
											<h3 className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#F86531] via-[#C42F35] to-white mb-3">
												Sign In to Book Passes
											</h3>
											<p className="text-gray-300 text-sm mb-6 max-w-md mx-auto leading-relaxed">
												Please log in with Google to
												unlock E-Summit &apos;27 event
												passes and registrations.
											</p>
											<Button
												onClick={() =>
													login(
														"/payment?type=esummit",
													)
												}
												className="bg-gradient-to-r from-[#F86531] via-[#C42F35] to-[#13324F] text-black font-bold px-8 py-6 rounded-xl hover:opacity-90 shadow-[0_0_20px_rgba(248,101,49,0.4)]"
											>
												Sign In with Google
											</Button>
										</div>
									) : !hasProfile ? (
										<div className="w-full bg-black/60 border border-white/10 rounded-3xl p-8 backdrop-blur-xl text-center shadow-2xl">
											<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F86531]/10 border border-[#F86531]/30 text-[#F86531] text-xs font-semibold mb-4">
												<UserCheck className="w-3.5 h-3.5" />
												Details Required
											</div>
											<h3 className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#F86531] via-[#C42F35] to-white mb-3">
												Complete Your Profile Details
											</h3>
											<p className="text-gray-300 text-sm mb-6 max-w-md mx-auto leading-relaxed">
												Please fill your student and
												college details once to unlock
												the KonfHub pass registration.
											</p>
											<Button
												onClick={() =>
													router.push(
														"/profile?redirect=/payment?type=esummit",
													)
												}
												className="bg-gradient-to-r from-[#F86531] via-[#C42F35] to-[#13324F] text-black font-bold px-8 py-6 rounded-xl hover:opacity-90 shadow-[0_0_20px_rgba(248,101,49,0.4)]"
											>
												Fill Details Form
											</Button>
										</div>
									) : (
										<div id="konfhub-booking-section" className="w-full text-center">
											<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-4">
												<ShieldCheck className="w-3.5 h-3.5" />
												Registration Form Accessible
											</div>
											<h3 className="text-2xl md:text-3xl font-extrabold text-white mb-2">
												Book Your E-Summit Pass
											</h3>
											<p className="text-gray-300 text-sm mb-6 max-w-md mx-auto">
												Official registration powered by
												KonfHub widget. Click below to
												book:
											</p>
											<div className="w-full flex justify-center">
												<KonfHubButton buttonId="btn_0873c479a20e" />
											</div>
										</div>
									)}
								</div>
								{/* Passes */}
								<div className="pass-container gap-10 justify-center mb-10">
									<PassCard
										title="Silver Pass"
										originalPrice={799}
										priceText="₹649/-"
										features={[
											{
												label: "Hospitality Kit",
												available: true,
											},
											{
												label: "Keynote Speaker Session",
												available: true,
											},
											{
												label: "Fireside Chat with Founders",
												available: true,
											},
											{
												label: "Networking at Startup Expo",
												available: true,
											},
											{
												label: "Events and Competitions",
												available: true,
											},
											{
												label: "Access to Panel Discussions",
												available: true,
											},
											{
												label: "Accomodation",
												available: false,
											},
											{
												label: "Vouchers and Perks from sponsors",
												available: false,
											},
											{
												label: "E-summit Merch",
												available: false,
											},
											{
												label: "Food from Fri. night to Sun. night",
												available: false,
											},
										]}
									/>

									<PassCard
										title="Gold Pass"
										originalPrice={2099}
										priceText="₹1899/-"
										features={[
											{
												label: "Hospitality Kit",
												available: true,
											},
											{
												label: "Keynote Speaker Session",
												available: true,
											},
											{
												label: "Fireside Chat with Founders",
												available: true,
											},
											{
												label: "Networking at Startup Expo",
												available: true,
											},
											{
												label: "Events and Competitions",
												available: true,
											},
											{
												label: "Access to Panel Discussions",
												available: true,
											},
											{
												label: "Accomodation",
												available: true,
											},
											{
												label: "Vouchers and Perks from sponsors",
												available: true,
											},
											{
												label: "E-summit Merch",
												available: true,
											},
											{
												label: "Food from Fri. night to Sun. night",
												available: false,
											},
										]}
									/>

									<PassCard
										title="Diamond Pass"
										originalPrice={2399}
										priceText="₹2199/-"
										features={[
											{
												label: "Hospitality Kit",
												available: true,
											},
											{
												label: "Keynote Speaker Session",
												available: true,
											},
											{
												label: "Fireside Chat with Founders",
												available: true,
											},
											{
												label: "Networking at Startup Expo",
												available: true,
											},
											{
												label: "Events and Competitions",
												available: true,
											},
											{
												label: "Access to Panel Discussions",
												available: true,
											},
											{
												label: "Accomodation",
												available: true,
											},
											{
												label: "Vouchers and Perks from sponsors",
												available: true,
											},
											{
												label: "E-summit Merch",
												available: true,
											},
											{
												label: "Food from Fri. night to Sun. night",
												available: true,
											},
										]}
									/>
								</div>

								{/* CTA */}
								<div className="flex justify-center mb-20">
									<button
										type="button"
										onClick={() => {
											const el = document.getElementById("konfhub-booking-section");
											if (el) {
												el.scrollIntoView({ behavior: "smooth" });
											} else {
												router.push("/payment?type=esummit");
											}
										}}
										className="pass-button"
									>
										Get Pass
									</button>
								</div>
							</>
						)}
						{type === "esummit_startups" && (
							<div className="w-full max-w-xl flex flex-col items-center justify-center mb-20 px-4 text-center">
								<div className="w-full bg-black/60 border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-2xl">
									<h3 className="text-2xl font-bold text-white mb-3">
										Startup Expo &amp; Showcase Passes
									</h3>
									<p className="text-gray-300 text-sm mb-6 leading-relaxed">
										Register your startup for exhibition
										booth, investor pitch, and demo day
										through our Startup Expo portal.
									</p>
									<Link href="/startup-expo">
										<Button className="bg-gradient-to-r from-[#F86531] via-[#C42F35] to-[#13324F] text-black font-bold px-8 py-6 rounded-xl hover:opacity-90">
											Explore Startup Expo
										</Button>
									</Link>
								</div>
							</div>
						)}
					</>
				)}

				{/* -------------- STARTUP JUNCTION -------------- */}
				{type === "startup_junction" && (
					<div className="w-full max-w-4xl flex flex-col items-center mt-6 mb-20 px-4">
						<div className="w-full bg-black/60 border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-xl shadow-2xl">
							<div className="text-center mb-6">
								<h2 className="text-2xl md:text-3xl font-extrabold text-white mb-2">
									Startup Junction 2026 - {startupJunctionCities[sjCity].label}
								</h2>
								<p className="text-sm font-semibold text-[#F86531] mb-2">
									Date: {startupJunctionCities[sjCity].date}
								</p>
								<p className="text-gray-300 text-sm mb-5">
									Select your city and pass below to register for Startup Junction.
								</p>
								<div className="inline-flex flex-wrap justify-center gap-2 bg-gray-900/80 border border-gray-700 rounded-xl p-1">
									{(Object.keys(startupJunctionCities) as Array<keyof typeof startupJunctionCities>).map((cityKey) => {
										const active = sjCity === cityKey;
										return (
											<button
												key={cityKey}
												type="button"
												onClick={() => setSjCity(cityKey)}
												className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
													active
														? "bg-gradient-to-r from-[#F86531] to-[#C42F35] text-black shadow"
														: "text-gray-300 hover:text-white hover:bg-gray-800"
												}`}
											>
												{startupJunctionCities[cityKey].label}
											</button>
										);
									})}
								</div>
							</div>
							<div className="w-full overflow-hidden rounded-2xl bg-white">
								<iframe
									key={sjCity}
									src={startupJunctionCities[sjCity].src}
									id="konfhub-widget"
									title={startupJunctionCities[sjCity].title}
									width="100%"
									height="500"
									allow="payment"
									className="border-0 w-full"
								/>
							</div>
						</div>
					</div>
				)}
			</div>
		</section>
	);
};

// -----------------------------
// DEFAULT EXPORT WRAPPER
// -----------------------------
export default function Page() {
	return (
		<Suspense
			fallback={<div className="text-white p-10">Loading payment...</div>}
		>
			<PageContent />
		</Suspense>
	);
}

// Forces fresh fetch + avoids prerender crash
export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";
