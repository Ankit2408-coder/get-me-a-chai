import React from 'react'

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="flex items-center justify-center px-4 h-16">
      <span className="relative inline-block px-4 py-2 text-lg sm:text-2xl md:text-3xl font-extrabold 
  bg-gradient-to-r from-[#22c55e] via-[#06b6d4] to-[#3b82f6] 
  bg-clip-text text-transparent">
            <span className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-r from-[#22c55e]/20 via-[#06b6d4]/20 to-[#3b82f6]/20 blur-lg"></span>
            © {new Date().getFullYear()} Get Me a Chai●Ankit Prajapati  — All rights reserved!
          </span>
    </footer>
  )
}

export default Footer
        
