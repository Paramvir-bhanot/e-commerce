// components/page.js
'use client';
export default function Home()  {
  return (
   <section className="relative">
    <div className="absolute inset-0 overflow-hidden" />
     <video
       autoPlay
       loop
        muted
      className="w-full h-auto object-cover ">
       {/* Mobile-first video source */}
       <source
         src="/videos/background-mobile.mp4"
         type="video/mp4"
         media="(max-width: 767px)"
      />
      {/* Default video source for large screens */}
      <source
         src="/videos/background-desktop.mp4"
         type="video/mp4"
        />
      Your browser does not support the video tag.
    </video>
  </section> 
 )
}
