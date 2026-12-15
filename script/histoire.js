if (window.innerWidth > 1280) {
      const gsapScript = document.createElement('script');
      gsapScript.src = 'https://unpkg.com/gsap@3/dist/gsap.min.js';
      gsapScript.onload = () => {
        const scrollScript = document.createElement('script');
        scrollScript.src = 'https://unpkg.com/gsap@3/dist/ScrollTrigger.min.js';
        scrollScript.onload = () => {
          gsap.registerPlugin(ScrollTrigger);

          const scrollContainer = document.querySelector(".scroll-container");

          gsap.to(scrollContainer, {
            x: () => -(scrollContainer.scrollWidth - window.innerWidth),
            ease: "none",
            scrollTrigger: {
              trigger: scrollContainer,
              start: "top top",
              end: () => "+=" + (scrollContainer.scrollWidth - window.innerWidth),
              scrub: true,
              pin: true,
              anticipatePin: 1,
            }
          });

          gsap.utils.toArray(".parallax-image").forEach(image => {
            gsap.to(image, {
              x: -100,
              ease: "none",
              scrollTrigger: {
                trigger: image,
                start: "left right",
                end: "right left",
                scrub: true,
              }
            });
          });
        };
        document.body.appendChild(scrollScript);
      };
      document.body.appendChild(gsapScript);
    }