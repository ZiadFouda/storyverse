import WorldLessonTemplate from '../components/WorldLessonTemplate';

export default function World1() {
  return (
    <WorldLessonTemplate
      worldId={1}
      emoji="⚡"
      titlePrefix="Level 1:"
      titleHighlight="The Physics Quest"
      bgGradient="bg-gradient-to-b from-[#0b2545] via-[#134074] to-[#1d6fa5]"
      teacherId="miss-sheeren"
      storyTitle="📖 Trapped in the Blocky VR World"
      introAudioCaption="Hello, I'm Miss Sheeren, your physics teacher for this quest! You must use the power of forces and Newton's three laws to build a door out of blocks!"
      storyLines={[
        { speaker: 'sophia', text: "I took off my VR headset, and I'm STILL inside the game! Everything has bright blue pixelated skies and green blocks with 90-degree angles!" },
        { speaker: 'milo', text: "Greetings, human! I am Milo, your flying cat guide! To open the portal, you must push the blocks together using forces!", position: 'right' },
        { speaker: 'miss-sheeren', text: "A force is an invisible push or pull acting on an object (the system) from an agent. Remember Newton's 3rd Law: every action has an equal and opposite reaction!" },
      ]}
      lessonHeading="⚡ Miss Sheeren's Physics Lesson"
      factCards={[
        { icon: '💪', title: 'Force, System & Agent', text: 'A force is an invisible push or pull. The object receiving the force is the SYSTEM, and what applies it is the AGENT.' },
        { icon: '⚖️', title: 'Balanced Forces', text: 'Same amount of Newtons in opposite directions — the forces cancel out and the object does not move.' },
        { icon: '🚀', title: 'Unbalanced Forces', text: 'One side has more Newtons than the opposite side, causing the object to move!' },
        { icon: '🧱', title: "Newton's 3rd Law", text: 'Every action has an equal and opposite reaction — hit a block hard, and it pushes back on your hand equally!' },
      ]}
      realLifeTitle="🖐️ From the Story: Hitting a Table or Block"
      realLifeText="When Sophia ran into a stubborn block at full speed, she bounced backward in pain! Just like hitting your hand on a table, the harder you hit, the harder the object pushes back on you."
      lessonAudioCaption="Forces can be balanced or unbalanced. Unbalanced forces make objects move, and Newton's third law says every action has an equal and opposite reaction!"
      quizTitle="⚡ Physics Quest Quiz"
      questions={[
        {
          q: 'What is a force?',
          options: ['An invisible push or pull that acts on an object', 'A type of battery', 'The color of a block', 'A glowing portal'],
          correct: 0,
          hint: 'Think about how Sophia moves the giant blocks!',
          explanation: 'Miss Sheeren taught that a force is an invisible push or pull that acts on an object.',
        },
        {
          q: 'In physics, what is the "system" and what is the "agent"?',
          options: ['System is the object; agent is the force applied to it', 'System is Milo; agent is the sky', 'Both mean the exact same thing', 'System is speed; agent is weight'],
          correct: 0,
          hint: 'One receives the force, and one applies it!',
          explanation: 'The system is the object itself, and the agent is the force being applied to that object.',
        },
        {
          q: 'What happens when forces on an object are BALANCED?',
          options: ['The object does not move', 'The object flies into space', 'The object spins faster', 'The object disappears'],
          correct: 0,
          hint: 'Equal Newtons are pushing in opposite directions!',
          explanation: 'Balanced forces apply the same amount of Newtons in opposite directions, so the object stays still.',
        },
        {
          q: 'What kind of force did Sophia use to finally push the blocks together into a door?',
          options: ['Unbalanced force', 'Zero force', 'Invisible light', 'Friction only'],
          correct: 0,
          hint: 'One side needed more Newtons than the other so the blocks would move!',
          explanation: 'An unbalanced force means one side has more Newtons than the opposite side, causing the blocks to move.',
        },
        {
          q: "Why did Sophia's hand hurt when she hit the block (Newton's 3rd Law)?",
          options: ['Every action has an equal and opposite reaction', 'The block was made of ice', 'Balanced forces made her jump', 'Gravity turned off'],
          correct: 0,
          hint: 'What did Milo joke when Sophia bounced back?',
          explanation: "Newton's 3rd Law states that every action has an equal and opposite reaction — the block pushed back with the same force!",
        },
      ]}
      badge={{ id: 'physics_crystal', name: 'Physics Crystal', icon: '⚡' }}
      battleLabel="Physics Boss Challenge"
    />
  );
}
