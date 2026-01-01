import { useRef } from "react";
import { motion } from "framer-motion";

function App() {
  const audioRef = useRef(null);

  const startAudio = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.2; 
      audioRef.current.muted = false; 
      audioRef.current.play().catch(() => {});
    }
  };

  const fadeInTop = {
    hidden: { opacity: 0, y: -50 },
    visible: { opacity: 1, y: 0, transition: { duration: 1 } },
  };

  const fadeInBottom = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, delay: 0.5 } },
  };

  return (
    <div
      onClick={startAudio}
      className="relative h-screen w-full overflow-hidden cursor-pointer"
    >
      <video
        autoPlay
        loop
        muted
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="video/galaxy.mp4" type="video/mp4" />
      </video>
      <audio ref={audioRef} loop volume={0}>
        <source src="audio/h.mp3" type="audio/mp3" />
      </audio>

      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center text-center text-gold px-4 gap-80">
        <motion.div
          className="flex flex-col gap-10"
          variants={fadeInTop}
          initial="hidden"
          animate="visible"
        >
          <div className="mb-4 rounded-full border border-gold px-5 py-1 text-2xl tracking-wider text-white">
            ✨ CELEBRATE WITH US ✨
          </div>
          <p className="text-2xl text-white">Happy New Year</p>
        </motion.div>

        <motion.h1
          className="absolute h-190 font-bold drop-shadow-[0_0_25px_#f5c76a]"
          variants={fadeInBottom}
          initial="hidden"
          animate="visible"
        >
          <img src="image/two.png" alt="2025" className="h-150" />
        </motion.h1>

        <motion.div
          className="flex flex-col gap-10"
          variants={fadeInBottom}
          initial="hidden"
          animate="visible"
        >
          <p className="max-w-xl text-2xl text-white">
            Wishing you a year filled with{" "}
            <span className="font-semibold text-gold">joy</span>,{" "}
            <span className="font-semibold text-gold">success</span>, and{" "}
            <span className="font-semibold text-gold">
              endless possibilities
            </span>
          </p>

          <p className="text-white">
            Warm wishes from <br />
            <span className="font-semibold text-gold text-2xl">
              Abhishek Jha
            </span>
            <br /> <br />
            <span className=" text-gold text-xl">
              Follow
            </span> 
            <br />
            <a
              href="https://www.instagram.com/thecode_director/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 text-gold"
            >
              <img
                className="h-10 w-10 rounded-xl absolute"
                src="https://th.bing.com/th/id/OIP.ho1dc1a3VpPFl1Fy3pv5vAHaHZ?w=197&h=196&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
                alt="Instagram"
              />
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default App;
