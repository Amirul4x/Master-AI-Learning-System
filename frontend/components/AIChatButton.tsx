'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function AIChatButton() {
  return (
    <Link href="/ai-chat">
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-white border border-primary rounded-[30px] px-6 py-3 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 cursor-pointer group">
        {/* Text */}
        <span className="text-black font-normal text-xl font-['Poppins'] whitespace-nowrap">
          Hey, need help? 
        </span>




        
        {/* AI Robot Image */}
        <div className="relative w-14 h-14 animate-bounce-slow">
          <Image
            src="/images/ai-robot.png"
            alt="AI Robot"
            width={56}
            height={56}
            className="rounded-[18px] group-hover:scale-110 transition-transform duration-300"
          />
        </div>
      </div>
    </Link>
  );
}
