import WorldLessonTemplate from '../components/WorldLessonTemplate';

export default function World2() {
  return (
    <WorldLessonTemplate
      worldId={2}
      emoji="⚛️"
      titlePrefix="Level 2:"
      titleHighlight="The Chemistry Quest"
      bgGradient="bg-gradient-to-b from-[#1a0533] via-[#2e1065] to-[#4c1d95]"
      teacherId="mr-mahmoud"
      storyTitle="📖 The Atomic Power Plant"
      introAudioCaption="Hello, Sophia! I'm Mr. Mahmoud, your chemistry teacher. The laboratory has lost its energy — let's learn about atoms and energy levels to bring the light back!"
      storyLines={[
        { speaker: 'sophia', text: "Uhhh... Milo? I'm not in my bedroom! Where are we now?" },
        { speaker: 'milo', text: 'Welcome to the Atomic Power Plant! The lab lost its energy and the lights are flashing red!', position: 'right' },
        { speaker: 'mr-mahmoud', text: 'To turn the power machine back on, you must build an atom and give the electrons energy so they release light!' },
      ]}
      lessonHeading="⚛️ Mr. Mahmoud's Chemistry Lesson"
      factCards={[
        { icon: '🧱', title: 'Atoms Make Everything', text: 'Atoms are the tiny building blocks that make up all matter — your clothes, water, and even the air you breathe.' },
        { icon: '🎯', title: 'Inside the Nucleus', text: 'The center of the atom is called the NUCLEUS. It holds PROTONS (positive charge) and NEUTRONS (no charge).' },
        { icon: '🌀', title: 'Electrons in Energy Levels', text: 'ELECTRONS have a negative charge and move around the nucleus in different energy levels.' },
        { icon: '💡', title: 'How Atoms Make Light', text: 'Electrons gain energy to jump to a higher level, and when they drop back to a lower level, they release energy as LIGHT!' },
      ]}
      realLifeTitle="💡 From the Story: Bringing Back the Light"
      realLifeText="Sophia placed the energy crystal beside the dark lamp. The electrons jumped to higher energy levels, and as they returned to lower levels, they released light — making the lamp glow brighter than ever!"
      lessonAudioCaption="Protons and neutrons belong in the nucleus, while electrons move around them in energy levels. When an electron drops to a lower energy level, it can release light!"
      quizTitle="⚛️ Chemistry Quest Quiz"
      questions={[
        {
          q: 'What are atoms?',
          options: ['The tiny building blocks that make up all matter', 'Giant rocks in space', 'Special kinds of lamps', 'Wires inside a computer'],
          correct: 0,
          hint: 'Your clothes, water, and air are all made of them!',
          explanation: 'Atoms are the tiny building blocks that make up everything around us.',
        },
        {
          q: 'Which two particles are found together in the center (nucleus) of an atom?',
          options: ['Protons and neutrons', 'Electrons and photons', 'Only electrons', 'Crystals and lamps'],
          correct: 0,
          hint: 'One has a positive charge and one has no charge!',
          explanation: 'Protons (positive) and neutrons (no charge) sit in the nucleus at the center of the atom.',
        },
        {
          q: 'What charge does an electron have, and where does it move?',
          options: ['Negative charge; moves around the nucleus in energy levels', 'Positive charge; sits still in the center', 'No charge; floats outside the lab', 'Negative charge; stuck inside the nucleus'],
          correct: 0,
          hint: 'Remember Challenge 1: Build an Atom!',
          explanation: 'Electrons have a negative charge and move around the nucleus in different energy levels.',
        },
        {
          q: 'What happens when an electron GAINS energy?',
          options: ['It moves to a higher energy level', 'It disappears forever', 'It turns into a neutron', 'It stops moving'],
          correct: 0,
          hint: 'Think of climbing up stairs when you have extra energy!',
          explanation: 'When an electron gains energy, it jumps to a higher energy level.',
        },
        {
          q: 'How did the laboratory lamp produce light again?',
          options: ['Electrons moved back to a lower energy level and released light', 'Milo pushed the lamp with Newtons', 'Sophia cooled the lamp with ice', 'The protons left the atom'],
          correct: 0,
          hint: 'What happens when an electron drops back down?',
          explanation: 'When an electron loses energy and returns to a lower energy level, it releases energy in the form of light!',
        },
      ]}
      badge={{ id: 'chemistry_crystal', name: 'Atomic Crystal', icon: '⚛️' }}
      battleLabel="Chemistry Boss Challenge"
    />
  );
}
