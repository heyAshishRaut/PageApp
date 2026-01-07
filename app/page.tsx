import Image from "next/image"
import logo from "@/public/img_2.png"
import AnimateText from "@/app/components/animateText"
import GetStarted from "@/app/components/getStarted"
export default function Home() {
    return (
        <div className="min-h-screen w-screen flex flex-col gap-y-16 font-manrope bg-[oklch(0.919_0.063_210)]/70">

            {/* Navbar */}
            <div className={`h-[60px] w-full border-b border-[oklch(0.571_0.181_210.0)] px-[8px] md:px-[50px] lg:px-[120px] flex items-center`}>
                <div className={`flex items-center gap-x-2 md:gap-x-3 text-[oklch(0.272_0.076_210.0)]`}>
                    <Image src={logo} alt={"Logo"} height={35} width={35}/>
                    <div className={`font-instrument text-4xl`}>Page</div>
                </div>
            </div>

            {/* Hero Section */}
            <div className={`flex-1 w-full flex flex-col items-center gap-y-10 text-center px-[8px] md:px-[50px] lg:px-[120px]`}>
                <div className={`text-[oklch(0.272_0.076_210.0)] font-instrument text-6xl lg:text-8xl mt-16`}>
                    <AnimateText text={`Share your work, socials, and presence with a single link.`}/>
                </div>

                <div className={`flex`}>
                    <GetStarted/>
                </div>
            </div>

            {/* Video Section */}
            <div className={`h-[600px] w-full flex justify-center px-[8px] md:px-[50px] lg:px-[120px]`}>
                <div className={`h-full w-full bg-[oklch(0.571_0.181_210.0)]/30 aspect-video rounded-3xl`}>

                </div>

            </div>

            {/* Bento Grid Section */}
            <div className={`h-[600px] w-full flex justify-center px-[8px] md:px-[50px] lg:px-[120px]`}>
                <div className={`h-full w-full `}>

                </div>

            </div>
        </div>
    )
}