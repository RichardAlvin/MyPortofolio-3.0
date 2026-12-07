import React from 'react'
import "./root.css";
import Navbar from '@/app/components/Navbar'
import Footer from '@/app/components/Footer'

const layout = ({ children } : { children : React.ReactNode }) => {
  return (
    <>
      <Navbar />
      {/* pt-16 agar konten halaman tidak tertutup oleh fixed navbar */}
      <main className="flex-1 pt-16">
        {children}
      </main>
      <Footer />
    </>
  )
}

export default layout