"use client"

import { motion } from "motion/react"
import AnimateText from "@/app/components/animateText"

import Image from "next/image"
import logo from "@/public/img_2.png"
import signInImg from "@/public/signin.jpg"
import googleIcon from "@/public/img_3.png"

const Page = () => {
    return (
        <div className="min-h-screen w-screen flex flex-col font-manrope bg-[oklch(0.919_0.063_210)]/70">

            {/* Navbar */}
            <div className={`h-[60px] w-full border-b border-[oklch(0.571_0.181_210.0)] px-[8px] md:px-[50px] lg:px-[120px] flex items-center`}>
                <div className={`flex items-center gap-x-2 md:gap-x-3 text-[oklch(0.272_0.076_210.0)]`}>
                    <Image src={logo} alt={"Logo"} height={35} width={35}/>
                    <div className={`font-instrument text-4xl`}>Page</div>
                </div>
            </div>

            {/* Hero Section */}
            <div className={`flex-1 w-full flex px-[10px] md:px-[50px] lg:px-[120px] py-4`}>
                <motion.div
                    initial = {{
                        opacity: 0,
                        filter: `blur(10px)`
                    }}
                    animate = {{
                        opacity: 1,
                        filter: `blur(0px)`
                    }}
                    transition = {{
                        duration: 0.5,
                        ease: "easeIn"
                    }}
                    className={`flex-1 w-1/2 flex flex-col`}>
                    <div className={`text-8xl font-instrument text-[oklch(0.272_0.076_210.0)]`}>SignIn</div>

                    <div className={`flex-1 w-full pt-16 flex items-start`}>
                        <div className={`flex items-center gap-x-4 border rounded-full pr-8 p-1 cursor-default`}>
                            <div className={`p-2 rounded-full bg-[oklch(0.272_0.076_210.0)]`}>
                                <Image src={googleIcon} alt={`Google`} height={40} width={40} />
                            </div>
                            <div className={`font-instrument text-2xl`}>Sign In with Google</div>
                        </div>
                    </div>
                </motion.div>
                <div
                    style={{ backgroundImage: `url(${signInImg.src})`, backgroundSize: 'cover', backgroundPosition: 'center', }} className={`rounded-lg flex-1 w-1/2 flex items-center justify-center font-instrument text-7xl text-white text-shadow-2xs text-center`}>
                    <AnimateText text={`Designed to hold what matters to you.`}/>
                </div>
            </div>
        </div>
    )
}

export default Page