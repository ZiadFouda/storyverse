import StoryBattleTemplate from '../../components/StoryBattleTemplate';

export default function Battle1() {
  return (
    <StoryBattleTemplate
      worldId={1}
      subjectLabel="⚡ LEVEL 1 • PHYSICS (MISS SHEEREN)"
      bgStyle="radial-gradient(ellipse at top, #0c4a6e 0%, #082f49 50%, #000 100%)"
      boss={{
        name: 'The Stubborn Block',
        shortName: 'Block',
        emoji: '🟩',
        color: '#38BDF8',
        maxHp: 100,
        subtitle: 'Physics Portal Trial',
        teacherHint: 'Miss Sheeren says: Use forces and Newton’s 3rd Law to move the blocks into a door!',
        intro: "I'm a giant 90-degree green block! Balanced forces won't move me!",
        attackLines: [
          'Equal Newtons in opposite directions — I stay still!',
          'Hit me hard and your hand will hurt back!',
          'Can you make an unbalanced force, Sophia?',
        ],
      }}
      rounds={[
        {
          question: '⚡ What is a force?',
          options: [
            { text: 'An invisible push or pull on an object', correct: true, damage: 25 },
            { text: 'A glowing VR screen', correct: false },
            { text: 'The color of a block', correct: false },
            { text: 'A type of cat food', correct: false },
          ],
          correctMsg: 'Direct hit! You applied a push force to the block!',
          wrongMsg: 'Not quite! A force is a push or pull!',
          projectile: '⚡',
        },
        {
          question: '⚖️ What happens when forces on a block are BALANCED?',
          options: [
            { text: 'The block flies away', correct: false },
            { text: 'The block does not move', correct: true, damage: 25 },
            { text: 'The block breaks in half', correct: false },
            { text: 'The block turns red', correct: false },
          ],
          correctMsg: 'Correct! Balanced forces mean equal Newtons in opposite directions!',
          wrongMsg: 'Oops! Balanced forces cancel out so the object stays still!',
          projectile: '⚖️',
        },
        {
          question: '🚀 Which force causes the block to finally move into place?',
          options: [
            { text: 'Zero Newtons', correct: false },
            { text: 'Balanced force', correct: false },
            { text: 'Unbalanced force', correct: true, damage: 25 },
            { text: 'No agent at all', correct: false },
          ],
          correctMsg: 'UNBALANCED PUSH! The block slides into the portal frame!',
          wrongMsg: 'Only an unbalanced force can make the block move!',
          projectile: '🚀',
        },
        {
          question: "🧱 Newton's 3rd Law says every action has...",
          options: [
            { text: 'An equal and opposite reaction', correct: true, damage: 25 },
            { text: 'No reaction at all', correct: false },
            { text: 'A smaller reaction', correct: false },
            { text: 'A slower reaction', correct: false },
          ],
          correctMsg: 'PORTAL OPEN! You mastered Newton’s 3rd Law!',
          wrongMsg: 'Remember: the block pushes back with equal and opposite force!',
          projectile: '🚪',
        },
      ]}
      badge={{ id: 'physics_crystal', name: 'Physics Crystal', icon: '⚡' }}
    />
  );
}
