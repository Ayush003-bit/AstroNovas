
 export function Footer() {
    return(
        <footer className="fixed bottom-0 left-0 w-full z-50
                           flex items-center justify-center
                           py-4 px-6 md:py-6
                           bg-gray-900/90 backdrop-blur-md
                           text-gray-300
                           shadow-[0_-4px_20px_rgba(0,0,0,0.3)]">

            <p className="text-sm md:text-base font-medium tracking-wide
                          hover:text-white transition duration-300">
                © 2026 All Rights Reserved
            </p>

        </footer>
    )
}

export default Footer