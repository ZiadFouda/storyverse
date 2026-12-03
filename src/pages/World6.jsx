import WorldLessonTemplate from '../components/WorldLessonTemplate';

export default function World6() {
  return (
    <WorldLessonTemplate
      worldId={6}
      emoji="🧱"
      titlePrefix="Level 6:"
      titleHighlight="The Mechanics Quest"
      bgGradient="bg-gradient-to-b from-[#4c0519] via-[#881337] to-[#be185d]"
      teacherId="mr-ramy"
      storyTitle="📖 The Sliding Wooden Box"
      introAudioCaption="Hello, I'm Mr. Ramy, your mechanics teacher! Today we will learn about friction force so you can stop the sliding wooden box before it reaches the gate!"
      storyLines={[
        { speaker: 'sophia', text: 'Tall trees, green hills, and a wooden box sliding toward a bright gate! Please tell me this is the last level!' },
        { speaker: 'milo', text: 'One more challenge first — Mechanics! We need to slow that sliding box down before it hits the gate!', position: 'right' },
        { speaker: 'mr-ramy', text: 'Friction is a force between two touching surfaces that acts against sliding. Choose the surface that creates the MOST friction!' },
      ]}
      lessonHeading="🧱 Mr. Ramy's Mechanics Lesson"
      factCards={[
        { icon: '🛑', title: 'What is Friction?', text: 'Friction is a force between two surfaces that are touching. It acts backward against sliding and slows moving objects down.' },
        { icon: '🧶', title: 'Rough Carpet vs. Smooth Table', text: 'A rough carpet creates MORE friction than a smooth table or smooth tiles, making it harder for things to slide.' },
        { icon: '👟', title: 'Helpful Friction', text: 'Your shoes need friction with the ground so you do not slip, and bicycle brakes use friction to stop wheels!' },
        { icon: '🔥', title: 'Unhelpful Friction', text: 'Sometimes friction between moving parts makes them warm and causes them to wear out.' },
      ]}
      realLifeTitle="📦 From the Story: Stopping the Wooden Box"
      realLifeText="Sophia saw three paths: smooth tiles, grass, and a rough carpet. She chose the rough carpet because it creates the most friction — and the box slowed down and stopped right before the gate, earning the 6th crystal for The Final Door!"
      lessonAudioCaption="Friction acts against sliding between two touching surfaces. Rough surfaces like carpet create more friction than smooth surfaces!"
      quizTitle="🧱 Mechanics Quest Quiz"
      questions={[
        {
          q: 'What is friction?',
          options: ['A force between two touching surfaces that acts against sliding', 'A type of Wi-Fi router', 'A particle inside the nucleus', 'The slope of a curve'],
          correct: 0,
          hint: 'Why does a book slow down and stop when pushed across a table?',
          explanation: 'Friction is a force between two surfaces that are touching, acting backward against sliding.',
        },
        {
          q: 'Which surface creates MORE friction?',
          options: ['A rough carpet', 'A smooth table', 'Smooth tiles', 'Wet ice'],
          correct: 0,
          hint: 'Which path did Sophia choose to stop the sliding box?',
          explanation: 'Mr. Ramy explained that a rough carpet creates more friction than a smooth table or smooth tiles.',
        },
        {
          q: 'How does friction act on a sliding box?',
          options: ['Backward, against the sliding direction, slowing it down', 'Forward, making it speed up forever', 'Upward into the sky', 'It has no effect'],
          correct: 0,
          hint: 'Remember the book sliding across the table!',
          explanation: 'Friction acts backward against the sliding motion, slowing the object down until it stops.',
        },
        {
          q: 'Which is an example of HELPFUL friction from the story?',
          options: ['Shoes gripping the ground and bicycle brakes stopping wheels', 'Moving parts wearing out', 'Lamps losing light', 'A smoothie surplus'],
          correct: 0,
          hint: 'Think about walking safely and riding a bike!',
          explanation: 'Friction helps our shoes grip the ground so we do not slip, and helps bicycle brakes stop the wheels.',
        },
        {
          q: 'When can friction be UNHELPFUL?',
          options: ['When moving parts get warm and wear out', 'When it helps you walk', 'When it stops a bicycle', 'When it stops the sliding box'],
          correct: 0,
          hint: 'What happens to machine parts that rub together too much?',
          explanation: 'Friction between moving parts can make them warm and cause them to wear out.',
        },
      ]}
      badge={{ id: 'mechanics_crystal', name: 'Mechanics Crystal', icon: '🧱' }}
      battleLabel="Mechanics Boss Challenge"
    />
  );
}
