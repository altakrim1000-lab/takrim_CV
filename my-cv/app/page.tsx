"use client";

import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-4 md:p-8">

      <div className="mx-auto max-w-6xl overflow-hidden rounded-xl bg-white shadow-xl animate-[fadeIn_0.8s_ease-out]">
        <div className="flex flex-col md:flex-row">
          <section className="flex-1 bg-slate-900 p-8 text-white">

            {/* hero Section  */}
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-4 border-slate-100 bg-slate-700">
                <Image
                  src="/photo.png"
                  width={96}
                  height={96}
                  alt="profile"
                  className="My-photo-cover"
                />
              </div>
              <div>
                <h1 className="text-3xl font-bold">
                  Al Takrim Hossain Iptu
                </h1>
                <p className="mt-2 text-lg font-semibold text-slate-200">
                  Junior Frontend Developer
                </p>
              </div>
            </div>
              
              {/* contact Section  */}
            <div className="mt-8">
              <h2 className="text-lg font-semibold uppercase tracking-wide">
                Contact
              </h2>
              <ul className="mt-3 space-y-3 text-sm text-slate-300">
                <li className="flex items-center gap-3">
                  <a
                    href="https://www.google.com/maps/search/Bangladesh"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-slate-600 p-2 text-slate-200 transition hover:bg-slate-800 hover:text-white"
                    aria-label="Bangladesh location"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                      <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
                    </svg> 
                    </a>
                  <span>Bangladesh</span>
                </li>
                <li className="flex items-center gap-3">
                  <a
                    href="https://www.google.com/maps/search/Chittagong+Mirsarai"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-slate-600 p-2 text-slate-200 transition hover:bg-slate-800 hover:text-white"
                    aria-label="Chittagong Mirsarai location"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                      <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
                    </svg>
                  </a>
                  <span>Mirsarai, Chittagong </span>
                </li>
                <li className="flex items-center gap-3">
                  <a
                    href="mailto:altakrim1000@gmail.com"
                    className="rounded-full border border-slate-600 p-2 text-slate-200 transition hover:bg-slate-800 hover:text-white"
                    aria-label="Email"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                      <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4.2-8 5.2-8-5.2V6l8 5.2L20 6v2.2Z" />
                    </svg>
                  </a>
                  <span>altakrim1000@gmail.com</span>
                </li>
                <li className="flex items-center gap-3">
                  <a
                    href="https://wa.me/8801835684626"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-slate-600 p-2 text-slate-200 transition hover:bg-slate-800 hover:text-white"
                    aria-label="WhatsApp"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                      <path d="M17.5 3.5A10.8 10.8 0 0 0 12 1.5C6.7 1.5 2.4 5.8 2.4 11.1c0 1.9.5 3.7 1.4 5.3L2 22l5.8-1.5a10.7 10.7 0 0 0 5.2 1.3h.1c5.3 0 9.6-4.3 9.6-9.6 0-2.6-.9-5-2.6-6.8ZM12 20.1c-1.6 0-3.2-.4-4.6-1.2l-.3-.2-3.4.9.9-3.3-.2-.4a8.6 8.6 0 0 1 1.3-10.8A8.7 8.7 0 0 1 12 2.6c4.7 0 8.5 3.8 8.5 8.5 0 4.7-3.8 8.5-8.5 8.5Zm4.7-6.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.2-.7.2-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.2-1.3-.8-.7-1.4-1.6-1.5-1.8-.1-.2 0-.4.1-.5l.2-.2c.1-.1.2-.2.3-.3.1-.1.2-.2.2-.4 0-.2-.1-.4-.2-.6-.1-.2-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4 0-.6.2-.2.2-.8.8-.8 2 0 1.2.8 2.3.9 2.5.1.2 1.7 2.6 4.1 3.6.6.2 1.1.3 1.4.4.6.2 1.1.2 1.5.1.4-.1 1.4-.6 1.6-1.1.2-.5.2-.9.2-1.1 0-.2-.2-.3-.4-.4Z" />
                    </svg>
                  </a>
                  <span>+880 1835684626</span>
                </li>
              </ul>
            </div>

               {/* Skills Section */}
            <div className="mt-8">
              <h2 className="text-lg font-semibold uppercase tracking-wide">
                Skills
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                <button className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200 transition hover:bg-slate-700 hover:text-white">
                  HTML
                </button>
                <button className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200 transition hover:bg-slate-700 hover:text-white">
                  CSS
                </button>
                <button className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200 transition hover:bg-slate-700 hover:text-white">
                  JavaScript
                </button>
                <button className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200 transition hover:bg-slate-700 hover:text-white">
                  React
                </button>
                <button className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200 transition hover:bg-slate-700 hover:text-white">
                  Next.js
                </button>
                <button className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200 transition hover:bg-slate-700 hover:text-white">
                  Responsive Design
                </button>
                <button className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200 transition hover:bg-slate-700 hover:text-white">
                  Figma
                </button>
                <button className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200 transition hover:bg-slate-700 hover:text-white">
                  Accessibility
                </button>
              </div>
            </div>

            {/* Tools Section  */}
              <div className="mt-8 ">
              <h2 className="text-lg font-semibold uppercase tracking-wide">
                Tools
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                <button className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200 transition hover:bg-slate-700 hover:text-white">
                  VS Code
                </button>
                <button className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200 transition hover:bg-slate-700 hover:text-white">
                  Git & GitHub
                </button>
                <button className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200 transition hover:bg-slate-700 hover:text-white">
                  Chrome DevTools
                </button>
                <button className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200 transition hover:bg-slate-700 hover:text-white">
                  Vercel
                </button>
              </div>
            </div>

                   {/* Learning platforms section  */}
            <div className="mt-8 ">
              <h2 className="text-lg font-semibold uppercase tracking-wide">
                Learning Platforms
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                <button className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200 transition hover:bg-slate-700 hover:text-white">
                  W3Schools
                </button>
                <button className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200 transition hover:bg-slate-700 hover:text-white">
                  Programing Hero
                </button>
              <button className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200 transition hover:bg-slate-700 hover:text-white">
                  FreeCodeCamp
                </button>
              </div>
            </div>
                     
                     {/* icon section  */}
            <div className="mt-8 flex justify-center gap-4 border-t border-slate-700 pt-6">
              <a
                href="https://github.com/altakrim1000-lab"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="rounded-full border border-slate-600 p-3 text-slate-200 transition hover:bg-slate-800 hover:text-white"
              > 
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.38-3.88-1.38-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.25 3.33.95.1-.74.4-1.25.72-1.54-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18A10.97 10.97 0 0 1 12 6.8c.97.01 1.95.13 2.86.38 2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.76.11 3.05.73.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.41-5.26 5.69.41.35.77 1.04.77 2.1 0 1.52-.01 2.75-.01 3.12 0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
              </a>
              <a
                href="https://modern-web-solutions-frontend.vercel.app"
                target="_blank"
                rel="noreferrer"
                aria-label="Portfolio"
                className="rounded-full border border-slate-600 p-3 text-slate-200 transition hover:bg-slate-800 hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                  <path d="M3 4.5A1.5 1.5 0 0 1 4.5 3h15A1.5 1.5 0 0 1 21 4.5v15a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19.5v-15ZM5 7v10h14V7H5Zm2 2h3v2H7V9Zm0 4h3v2H7v-2Zm5-4h5v2h-5V9Zm0 4h5v2h-5v-2Z" />
                </svg>
              </a>
            </div>
          </section>

            {/* About Section  */}
          <section className="flex-2 bg-white p-8">
            <div className="mb-8 border-b border-slate-200 pb-6">
              <h2 className="text-lg font-semibold uppercase tracking-wide text-slate-800">
                About Me
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-700">
                I started my web development journey by learning through Google
                searches and free online resources. After six months of
                self-learning, I enrolled in Programming Hero to build a stronger
                foundation and improve my practical skills.
              </p>
              <p className="mt-4 text-sm leading-7 text-slate-700">
                Since then, I have been continuously learning and working on
                real-world projects to strengthen my knowledge of HTML, CSS,
                JavaScript, React, and Next.js. I enjoy building responsive,
                user-friendly applications and am always eager to learn new
                technologies while improving my problem-solving skills.
              </p>
            </div>

            <div className="mb-8 border-b border-slate-200 pb-6">
              <h2 className="text-lg font-semibold uppercase tracking-wide text-slate-800">
                Experience
              </h2>
              <div className="mt-3">
                <h3 className="font-semibold text-slate-900">
                  Frontend Developer Intern
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Developed clean, modern interfaces using Next.js and Tailwind
                  CSS. Focused on responsive layouts, accessibility, and user
                  experience across real web projects.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold uppercase tracking-wide text-slate-800">
                Projects
              </h2>
              <div className="mt-3 space-y-4 text-sm text-slate-600">
                <div>
                  <h3 className="font-semibold text-slate-900">Portfolio Website</h3>
                  <p className="mt-1">
                    Built a personal portfolio using Next.js, Tailwind CSS, and
                    responsive design to showcase skills, projects, and contact
                    information.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Responsive Web App</h3>
                  <p className="mt-1">
                    Created a real-world web application to improve usability,
                    interactivity, and front-end development workflow with React
                    and clean component-based architecture.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
