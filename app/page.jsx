// app/login/page.jsx

"use client";

import { signIn } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
export default function LoginPage() {
  return (
    <div className="flex items-center text-center justify-center min-h-screen">
      <div className="p-6  shadow-lg rounded-xl">
        {/* export default function Home() { */}
        <>
          <div className="flex flex-col gap-4 items-center text-white min-h-[40vh] px-2 md:px-6 text-xs md:text-base justify-center">
            <div className="flex items-center text-2xl md:text-4xl font-bold">
              <span className="bg-gradient-to-r from-[#feda75] via-[#fa7e1e] via-[#d62976] via-[#962fbf] to-[#4f5bd5] bg-clip-text text-transparent">
                Get Me a Chai
              </span>
              <img className="invertImg ml-2 w-10 md:w-16" src="/Chai.gif" alt="chai" />
            </div>

            <p className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-purple-500 to-pink-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-purple-200 dark:focus:ring-purple-800">
              <span className="relative px-5 py-2.5 bg-gray-900 text-white rounded-md">
                A crowdfunding platform for creators to fund their projects.
              </span>
            </p>
            <p className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium rounded-lg bg-gradient-to-br from-purple-500 to-pink-500">
              <span className="relative px-5 py-2.5 bg-gray-900 text-white rounded-md">
                A place where your fans can buy you a chai. Unleash the power of your fans and get your projects funded.
              </span>
            </p>

            <div className="flex flex-col md:flex-row gap-2">
              <Link href={"/login"}>
                <button type="button" className="text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:bg-gradient-to-l focus:ring-4 focus:outline-none focus:ring-purple-200 dark:focus:ring-purple-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Start Here</button>
              </Link>
              <Link href="/about">
                <button type="button" className="text-white bg-gradient-to-r from-cyan-400 via-cyan-500 to-cyan-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 shadow-lg shadow-cyan-500/50 dark:shadow-lg dark:shadow-cyan-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Read More</button>
              </Link>
            </div>
          </div>
          <div className="bg-white h-1 opacity-10"></div>

          <div className="text-white container mx-auto pb-16 pt-10 px-4 md:px-10">
            <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#feda75] via-[#fa7e1e] via-[#d62976] via-[#962fbf] to-[#4f5bd5] bg-clip-text text-transparent text-center mb-10">Your Fans can buy you a Chai</h2>
            <div className="flex flex-col md:flex-row gap-8 justify-around items-center">
              <div className="item space-y-3 flex flex-col items-center justify-center">
                <img className="bg-slate-400 rounded-full p-2 text-black w-20 md:w-24" src="/man.gif" alt="" />
                <p className="font-bold text-center bg-gradient-to-r from-[#00b09b] to-[#96c93d] bg-clip-text text-transparent">Fans want to help</p>
                <p className="text-center bg-gradient-to-r from-[#00b09b] to-[#96c93d] bg-clip-text text-transparent">Your fans are available to support you</p>
              </div>
              <div className="item space-y-3 flex flex-col items-center justify-center">
                <img className="bg-slate-400 rounded-full p-2 text-black w-20 md:w-24" src="/coin.gif" alt="" />
                <p className="font-bold text-center bg-gradient-to-r from-[#00b09b] to-[#96c93d] bg-clip-text text-transparent">Fans want to contribute</p>
                <p className="text-center bg-gradient-to-r from-[#ff758c] via-[#a445b2] to-[#00c6ff] bg-clip-text text-transparent">
                  Your fans are eager to contribute to your success
                </p>
              </div>
              <div className="item space-y-3 flex flex-col items-center justify-center">
                <img className="bg-slate-400 rounded-full p-2 text-black w-20 md:w-24" src="/group.gif" alt="" />
                <p className="font-bold text-center bg-gradient-to-r from-[#00b09b] to-[#96c93d] bg-clip-text text-transparent">Fans want to collaborate</p>
                <p className="text-center bg-gradient-to-r from-[#a8ff78] via-[#78ffd6] to-[#00e0ff] bg-clip-text text-transparent">Your fans are ready to collaborate with you</p>
              </div>
            </div>
          </div>
          <div className="bg-white h-1 opacity-10"></div>

          <div className="text-white container mx-auto pb-16 pt-10 flex flex-col items-center justify-center">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-10 bg-gradient-to-r from-[#ff512f] to-[#dd2476] bg-clip-text text-transparent">Learn more about us</h2>
            {/* Responsive youtube embed */}
            <div className="w-full max-w-2xl aspect-video">
              <iframe
                className="w-full h-full rounded-lg"
                src="https://www.youtube.com/embed/ojuUnfqnUI0?si=wMUv4DG3ia6Wt4zn"
                title="YouTube video player"
                frameBorder={0}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </>
        );
      </div>
    </div>
  );
}
