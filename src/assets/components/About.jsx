import { useRef, useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

const About = () => {

  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const introRef = useRef(null)
  const starRef = useRef([])

  useEffect(() => {

    gsap.registerPlugin(ScrollTrigger)

    // Title Animation
    gsap.fromTo(
      titleRef.current,
      { y: 80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 40%",
          toggleActions: "play none none reverse"
        }
      }
    )

    // Intro Animation
    gsap.fromTo(
      introRef.current,
      { y: 80, opacity: 0, filter: "blur(10px)" },
      {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration: 1.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 45%",
          toggleActions: "play none none reverse"
        }
      }
    )

    // Stars Animation
    starRef.current.forEach((star, index) => {

      const direction = index % 2 === 0 ? 1 : -1
      const speed = 0.5 + Math.random() * 0.5

      gsap.to(star, {
        x: direction * (80 + index * 15),
        y: direction * (-40 - index * 10),
        rotation: direction * 360,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: speed
        }
      })

    })

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }

  }, [])

  const addToStars = (el) => {
    if (el && !starRef.current.includes(el)) {
      starRef.current.push(el)
    }
  }

  return (

    <section
      ref={sectionRef}
      className="min-h-screen relative overflow-hidden bg-gradient-to-b from-black to-[#9a74cf50] py-20"
    >

      {/* Stars */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <div
            ref={addToStars}
            key={`star-${i}`}
            className="absolute rounded-full"
            style={{
              width: `${10 + i * 3}px`,
              height: `${10 + i * 3}px`,
              backgroundColor: "white",
              opacity: 0.2 + Math.random() * 0.4,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Title */}
      <div className="container mx-auto px-4 flex flex-col items-center justify-center text-center">
        <h1
          ref={titleRef}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-12 text-white opacity-0"
        >
          About Me
        </h1>
      </div>

      {/* Intro Section */}
      <div
        ref={introRef}
        className="
        w-full
        flex
        flex-col
        md:flex-row
        justify-center
        md:justify-between
        items-center
        gap-10
        lg:px-24
        md:px-12
        px-6
        max-w-7xl
        mx-auto
        opacity-0
        "
      >

        <h3
          className="
          text-sm
          sm:text-base
          md:text-lg
          lg:text-xl
          font-bold
          text-purple-200
          tracking-wider
          max-w-xl
          text-center
          md:text-left
          leading-relaxed
          "
        >
          Hi, I’m Rahul Upadhyay, a passionate Full Stack Developer who enjoys building modern,
          scalable, and user-friendly web applications. I work with technologies like HTML5, CSS3,
          Tailwind CSS, Bootstrap, and React to create responsive and engaging user interfaces.
          On the backend, I use Node.js and Express.js to develop efficient APIs and server-side
          applications. I also work with TypeScript, Python, and MongoDB to build reliable and
          data-driven systems. With Git and GitHub for version control and GSAP for smooth
          animations, I focus on writing clean, maintainable code. I’m also exploring Generative
          AI to build intelligent applications that solve real-world problems.
        </h3>

        <img
          src="/images/person.png"
          alt="Profile Pic"
          className="
          w-40
          sm:w-52
          md:w-60
          lg:w-[24rem]
          mix-blend-lighten
          "
        />

      </div>

    </section>
  )
}

export default About