import StoryBattleTemplate from '../../components/StoryBattleTemplate';

export default function Battle2() {
  return (
    <StoryBattleTemplate
      worldId={2}
      subjectLabel="⚛️ LEVEL 2 • CHEMISTRY (MR. MAHMOUD)"
      bgStyle="radial-gradient(ellipse at top, #3b0764 0%, #1e1b4b 50%, #000 100%)"
      boss={{
        name: 'Power Outage Glitch',
        shortName: 'Outage',
        emoji: '🪫',
        color: '#A855F7',
        maxHp: 100,
        subtitle: 'Atomic Power Plant Trial',
        teacherHint: 'Mr. Mahmoud says: Build the atom and energize the electrons to restore the lab light!',
        intro: 'The Atomic Power Plant has lost its energy! The lamp is completely dark!',
        attackLines: [
          'The red warning lights are still flashing!',
          'Where do protons and neutrons belong?',
          'How do electrons release light, Sophia?',
        ],
      }}
      rounds={[
        {
          question: '⚛️ What are the tiny building blocks that make up all matter?',
          options: [
            { text: 'Atoms', correct: true, damage: 25 },
            { text: 'Wires', correct: false },
            { text: 'Smoothies', correct: false },
            { text: 'Carpets', correct: false },
          ],
          correctMsg: 'Yes! Clothes, water, and air are all made of atoms!',
          wrongMsg: 'Mr. Mahmoud reminds you: everything is made of atoms!',
          projectile: '⚛️',
        },
        {
          question: '🎯 Which particles belong in the NUCLEUS (center) of an atom?',
          options: [
            { text: 'Electrons only', correct: false },
            { text: 'Protons and neutrons', correct: true, damage: 25 },
            { text: 'Light waves', correct: false },
            { text: 'Energy crystals', correct: false },
          ],
          correctMsg: 'Atom built! Protons (+) and neutrons (0) are in the nucleus!',
          wrongMsg: 'Protons and neutrons sit in the center, while electrons orbit around!',
          projectile: '🎯',
        },
        {
          question: '⚡ What charge does an electron have?',
          options: [
            { text: 'Positive charge', correct: false },
            { text: 'No charge', correct: false },
            { text: 'Negative charge', correct: true, damage: 25 },
            { text: 'Double charge', correct: false },
          ],
          correctMsg: 'Right! Negatively charged electrons orbit in energy levels!',
          wrongMsg: 'Remember: Protons = +, Neutrons = 0, Electrons = -!',
          projectile: '⚡',
        },
        {
          question: '💡 How does the lamp release light?',
          options: [
            { text: 'Electrons drop to a lower energy level and release light', correct: true, damage: 25 },
            { text: 'Electrons leave the laboratory', correct: false },
            { text: 'The nucleus melts', correct: false },
            { text: 'Protons turn off', correct: false },
          ],
          correctMsg: 'THE LAMP GLOWS! Power is restored to the Atomic Power Plant!',
          wrongMsg: 'Electrons jump up with energy and release light when dropping back down!',
          projectile: '💡',
        },
      ]}
      badge={{ id: 'chemistry_crystal', name: 'Atomic Crystal', icon: '⚛️' }}
    />
  );
}
