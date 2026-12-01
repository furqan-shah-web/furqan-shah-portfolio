// Saara content yahin se aata hai. Sirf is file ko badlo.

export const site = {
  name: 'Furqan Shah',
  initials: 'FS',
  firstName: 'Furqan',
  title: 'Web Developer',
  description:
    'Portfolio of Furqan Shah, a web developer building fast, responsive websites with React and Next.js.',
  available: 'Open for projects',

  // "I’m a ..." ke baad ye lines bari bari type hoti hain
  roles: ['React developer', 'Next.js developer', 'Frontend developer', 'UI builder'],
  bio: 'I design and build fast, responsive websites that look sharp on every screen.',

  // Photo: file public/ folder me rakho, phir yahan likho, jaise '/me.jpg'. Khali = initials dikhte hain.
  photo: 'furqanshah1.jpg',
  // CV: PDF public/ folder me rakho, jaise '/cv.pdf'. Khali = button nahi dikhega.
  cv: 'my CV.png',

  // BADLO: ye sample numbers hain, apne asli numbers likho
  stats: [
    { value: 10, suffix: '+', label: 'Projects' },
    { value: 3, suffix: '+', label: 'Years learning' },
    { value: 100, suffix: '%', label: 'Responsive' },
  ],

  about: [
    'I’m a web developer who likes turning a rough idea into a site that loads quickly and works on every screen.',
    'I build with HTML, CSS and JavaScript, and use React and Next.js for larger projects. I publish my work with Git, GitHub and Vercel.',
  ],
  facts: [
    { label: 'Role', value: 'Web developer' },
    { label: 'Main stack', value: 'React, Next.js' },
    { label: 'Styling', value: 'Tailwind CSS, Bootstrap' },
    { label: 'Also good at', value: 'MS Office' },
  ],

  skills: [
    { group: 'Core web', note: 'The foundation of every project.', items: ['HTML', 'CSS', 'JavaScript'] },
    { group: 'Frameworks and styling', note: 'For apps that grow and look sharp.', items: ['React', 'Next.js', 'Tailwind CSS', 'Bootstrap'] },
    { group: 'Tools', note: 'How I ship and stay organized.', items: ['Git and GitHub', 'Vercel', 'MS Office'] },
  ],

  services: [
    { title: 'Business websites', text: 'Fast, mobile-friendly sites that present your business clearly.' },
    { title: 'Portfolio and landing pages', text: 'A sharp one-page site for a person, product or offer.' },
    { title: 'Admin panels', text: 'Simple dashboards to manage your site’s content and data.' },
    { title: 'Fixes and upgrades', text: 'Speed, layout and bug fixes for a site you already have.' },
  ],

  process: [
    { title: 'Talk', text: 'We discuss your goal, pages and timeline.' },
    { title: 'Design', text: 'I plan the layout, colors and content.' },
    { title: 'Build', text: 'I code the site and test it on phone and desktop.' },
    { title: 'Launch', text: 'I publish it live and help with changes.' },
  ],

  // Naya project: ek block copy karke neeche paste karo
  projects: [
    {
      title: 'MobileInfo',
      description:
        'A mobile specifications and price guide with brand pages, comparison and an admin panel to manage the data.',
      tags: ['Next.js', 'React', 'Tailwind'],
      image: 'mobileinfo.jpg', // jaise '/projects/mobileinfo.jpg' 
      live: 'https://my-web-pink-seven.vercel.app/',// live site ka link
      code: 'https://my-web-pink-seven.vercel.app/', // GitHub repository ka link 
    },
    {
      title: 'MobileInfo1',
      description:
        'A mobile specifications and price guide with brand pages, comparison and an admin panel to manage the data.',
      tags: ['Next.js', 'React', 'Tailwind'],
      image: 'mobileinfo.jpg', // jaise '/projects/mobileinfo.jpg' 
      live: 'https://my-web-pink-seven.vercel.app/',// live site ka link
      code: 'https://my-web-pink-seven.vercel.app/', // GitHub repository ka link 
    },
    {
      title: 'MobileInfo2',
      description:
        'A mobile specifications and price guide with brand pages, comparison and an admin panel to manage the data.',
      tags: ['Next.js', 'React', 'Tailwind'],
      image: 'mobileinfo.jpg', // jaise '/projects/mobileinfo.jpg' 
      live: 'https://my-web-pink-seven.vercel.app/',// live site ka link
      code: 'https://my-web-pink-seven.vercel.app/', // GitHub repository ka link 
    },
    {
      title: 'MobileInfo3',
      description:
        'A mobile specifications and price guide with brand pages, comparison and an admin panel to manage the data.',
      tags: ['Next.js', 'React', 'Tailwind'],
      image: 'mobileinfo.jpg', // jaise '/projects/mobileinfo.jpg' 
      live: 'https://my-web-pink-seven.vercel.app/',// live site ka link
      code: 'https://my-web-pink-seven.vercel.app/', // GitHub repository ka link 
    },
    {
      title: 'MobileInfo4',
      description:
        'A mobile specifications and price guide with brand pages, comparison and an admin panel to manage the data.',
      tags: ['Next.js', 'React', 'Tailwind'],
      image: 'mobileinfo.jpg', // jaise '/projects/mobileinfo.jpg' 
      live: 'https://my-web-pink-seven.vercel.app/',// live site ka link
      code: 'https://my-web-pink-seven.vercel.app/', // GitHub repository ka link 
    },
  ],

  email: 'furqanshahcom@gmail.com', // jaise 'name@gmail.com'
  // Sirf wahi icons dikhenge jinka link likha ho
  socials: {
    github: 'https://github.com/furqan-shah-web',
    linkedin: '',
    instagram: '',
    facebook: 'https://www.facebook.com/prince.furqan.khan.2025',
    youtube: 'https://www.youtube.com/channel/UCydEryZdHyrFUwmjP8byHFA',
    x: '',
    whatsapp: '', // jaise 'https://wa.me/923001234567'
    fiverr: '',
    upwork: '',
  },
};
