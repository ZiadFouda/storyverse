import WorldLessonTemplate from '../components/WorldLessonTemplate';

export default function World5() {
  return (
    <WorldLessonTemplate
      worldId={5}
      emoji="🌐"
      titlePrefix="Level 5:"
      titleHighlight="The ICT Quest"
      bgGradient="bg-gradient-to-b from-[#083344] via-[#0e7490] to-[#0284c7]"
      teacherId="mr-sobhy"
      storyTitle="📖 Two Giant Doors: Wired & Wireless"
      introAudioCaption="Hello, Sophia! I'm Mr. Mohamed Sobhy, your ICT teacher. Let's explore how computer networks connect devices using cables and wireless radio waves!"
      storyLines={[
        { speaker: 'sophia', text: 'Two giant doors! One has colorful cables connecting computers, and the other is surrounded by glowing waves!' },
        { speaker: 'milo', text: "This is the ICT Quest! Let's call Mr. Mohamed Sobhy on my phone to learn about computer networks!", position: 'right' },
        { speaker: 'mr-sobhy', text: 'A computer network connects two or more devices so they can share data — either through physical cables (wired) or radio waves (wireless)!' },
      ]}
      lessonHeading="🌐 Mr. Mohamed Sobhy's ICT Lesson"
      factCards={[
        { icon: '🖥️', title: 'What is a Network?', text: 'Two or more devices connected together so they can communicate and share data, pictures, videos, files, and printers.' },
        { icon: '🔌', title: 'Wired Networks', text: 'Use physical cables like Ethernet or Fiber Optic. Very stable, fast, and less affected by interference, though harder to move.' },
        { icon: '📶', title: 'Wireless Networks', text: 'No physical cables! Uses invisible radio waves (like Wi-Fi) and a router so phones and laptops can move around freely.' },
        { icon: '🏠', title: 'Using Both Together', text: 'Wireless signals can be weakened by walls and distance, so homes, schools, and offices often use both wired and wireless!' },
      ]}
      realLifeTitle="💻 From the Story: The Network Challenge"
      realLifeText="On the giant terminal, Sophia saw a computer connected with an Ethernet cable (wired network) and a laptop connected through Wi-Fi (wireless network using radio waves). Answering both unlocked the fifth crystal!"
      lessonAudioCaption="Wired networks use physical cables for a steady connection, while wireless networks use radio waves and a router so devices can move freely!"
      quizTitle="🌐 ICT Quest Quiz"
      questions={[
        {
          q: 'What is a computer network?',
          options: ['Two or more devices connected together to communicate and share data', 'A single broken laptop', 'A wooden box sliding on carpet', 'A smoothie stand'],
          correct: 0,
          hint: 'Think about how computers share pictures, files, and printers!',
          explanation: 'A computer network is a group of two or more devices connected together to communicate and share data.',
        },
        {
          q: 'Which cables are common examples in a WIRED network?',
          options: ['Ethernet cable or Fiber Optic cable', 'Invisible radio waves', 'Rough carpet strips', 'Tangent rails'],
          correct: 0,
          hint: 'Look behind the first giant door!',
          explanation: 'Wired networks connect devices using physical cables such as Ethernet or Fiber Optic cables.',
        },
        {
          q: 'What is a big advantage of a WIRED network?',
          options: ['It provides a stable, fast connection with less interference', 'You can carry a desktop anywhere without cords', 'It uses no cables at all', 'It never needs electricity'],
          correct: 0,
          hint: 'Cables carry data directly from one device to another!',
          explanation: 'Wired networks usually provide a stable and fast connection and are less affected by interference.',
        },
        {
          q: 'How does a WIRELESS network (like Wi-Fi) send information without cables?',
          options: ['Using invisible radio waves and a router', 'Using Ethernet cords', 'Using Newtons of force', 'Using protons'],
          correct: 0,
          hint: 'Think of the floating laptops and glowing waves behind the second door!',
          explanation: 'Wireless networks use invisible radio waves, often through a router, to connect devices without cables.',
        },
        {
          q: 'What can weaken a wireless (Wi-Fi) signal?',
          options: ['Walls, distance, and interference', 'Ethernet cables', 'Having too many smoothies', 'Balanced forces'],
          correct: 0,
          hint: 'Why might Wi-Fi get weaker in a far-away room?',
          explanation: 'Mr. Sobhy warned that wireless signals can be weakened by walls, distance, and interference.',
        },
      ]}
      badge={{ id: 'ict_crystal', name: 'Network Crystal', icon: '🌐' }}
      battleLabel="ICT Boss Challenge"
    />
  );
}
