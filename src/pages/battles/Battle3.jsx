import StoryBattleTemplate from '../../components/StoryBattleTemplate';

export default function Battle3() {
  return (
    <StoryBattleTemplate
      worldId={3}
      subjectLabel="📐 LEVEL 3 • CALCULUS (MR. MOHAMED EL HELW)"
      bgStyle="radial-gradient(ellipse at top, #064e3b 0%, #022c22 50%, #000 100%)"
      boss={{
        name: 'The Steep Curve',
        shortName: 'Curve',
        emoji: '⛰️',
        color: '#10B981',
        maxHp: 100,
        subtitle: 'Curved Road Trial',
        teacherHint: "Mr. Mohamed El Helw says: Use y = x² and y' = 2x to find the tangent rail's slope!",
        intro: 'My road bends and curves! Can your cart find the exact slope at x = 1?',
        attackLines: [
          'Some parts are flat, some parts are steep!',
          'Do you know what a tangent line is?',
          'Which rail has the right slope at x = 1?',
        ],
      }}
      rounds={[
        {
          question: '📐 What does a derivative tell us?',
          options: [
            { text: 'How steep a curve is at one chosen point', correct: true, damage: 25 },
            { text: 'How heavy the cart is', correct: false },
            { text: 'The color of the hills', correct: false },
            { text: 'How many coins a smoothie costs', correct: false },
          ],
          correctMsg: 'Correct! A derivative measures steepness at one exact point!',
          wrongMsg: 'Remember: the derivative tells us how steep the curve is!',
          projectile: '📐',
        },
        {
          question: '📏 What is a tangent line?',
          options: [
            { text: 'A curved tunnel', correct: false },
            { text: 'A straight line touching a curve at one point', correct: true, damage: 25 },
            { text: 'A circle', correct: false },
            { text: 'A broken rail', correct: false },
          ],
          correctMsg: 'Exact match! The tangent touches the curve at one point!',
          wrongMsg: 'A tangent line is straight and touches the curve at one point!',
          projectile: '📏',
        },
        {
          question: '➖ If a line stays completely flat, what is its slope?',
          options: [
            { text: '2', correct: false },
            { text: '1', correct: false },
            { text: '0', correct: true, damage: 25 },
            { text: '10', correct: false },
          ],
          correctMsg: 'Yes! A flat line goes up 0 squares, so its slope is 0!',
          wrongMsg: 'Flat means no rise at all — slope = 0!',
          projectile: '➖',
        },
        {
          question: "🛤️ For y = x² and y' = 2x, what is the slope at x = 1?",
          options: [
            { text: '2', correct: true, damage: 25 },
            { text: '0', correct: false },
            { text: '1', correct: false },
            { text: '5', correct: false },
          ],
          correctMsg: 'RAIL LOCKED! The cart zooms straight through the gate!',
          wrongMsg: "Plug 1 into y' = 2x: 2 × 1 = 2!",
          projectile: '🛒',
        },
      ]}
      badge={{ id: 'calculus_crystal', name: 'Calculus Crystal', icon: '📐' }}
    />
  );
}
