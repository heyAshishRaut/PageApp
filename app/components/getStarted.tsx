"use client"
import { motion } from "motion/react"
import { useRouter } from "next/navigation"

const GetStarted = () => {
    const router = useRouter()

    const redirectToSignIn = () => {
        router.push("/routes/signIn")
    }

    return (
        <div>
            <motion.div
                initial = {{
                    opacity: 0,
                    filter: `blur(10px)`,
                }}
                animate = {{
                    opacity: 1,
                    filter: `blur(0px)`,
                }}
                transition = {{
                    duration: 1.3,
                    ease: "easeIn"
                }}
                onClick={redirectToSignIn}
                className={`border border-[oklch(0.272_0.076_210.0)] text-[oklch(0.272_0.076_210.0)] transition-all duration-200 ease-in cursor-default hover:text-white hover:bg-[oklch(0.272_0.076_210.0)] h-[50px] w-[150px] text-2xl flex items-center justify-center font-instrument`}>
                Get Started
            </motion.div>
        </div>
    )
}

export default GetStarted