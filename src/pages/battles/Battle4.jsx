import StoryBattleTemplate from '../../components/StoryBattleTemplate';

export default function Battle4() {
  return (
    <StoryBattleTemplate
      worldId={4}
      subjectLabel="🍓 LEVEL 4 • ECONOMICS (MS. MARIAM)"
      bgStyle="radial-gradient(ellipse at top, #78350f 0%, #451a03 50%, #000 100%)"
      boss={{
        name: 'Smoothie Shop Chaos',
        shortName: 'Market',
        emoji: '🥤',
        color: '#F59E0B',
        maxHp: 100,
        subtitle: 'Market Equilibrium Trial',
        teacherHint: 'Ms. Mariam says: Balance demand and supply to fix the Strawberry Smoothie stand!',
        intro: '10 coins is too pricey, and now 15 festival kids want 6 smoothies! Help!',
        attackLines: [
          '20 smoothies and only 5 buyers — what is that?',
          '15 buyers and only 6 smoothies — help!',
          'Can you bring the market to equilibrium?',
        ],
      }}
      rounds={[
        {
          question: '🛍️ What does DEMAND mean?',
          options: [
            { text: 'How many people want to buy something and can afford it', correct: true, damage: 25 },
            { text: 'How many smoothies the seller blended', correct: false },
            { text: 'A rough carpet path', correct: false },
            { text: 'A Wi-Fi router', correct: false },
          ],
          correctMsg: 'Right! Demand is about how much customers want to buy!',
          wrongMsg: 'Demand is about customers and how much they want to buy!',
          projectile: '🛍️',
        },
        {
          question: '📦 20 smoothies made, but only 5 kids are buying. What is this?',
          options: [
            { text: 'Shortage', correct: false },
            { text: 'Surplus', correct: true, damage: 25 },
            { text: 'Equilibrium', correct: false },
            { text: 'Friction', correct: false },
          ],
          correctMsg: 'Correct! Extra smoothies left over is a SURPLUS!',
          wrongMsg: 'Extra items left over is called a surplus!',
          projectile: '📦',
        },
        {
          question: '🏃 15 festival customers want smoothies, but the shop only has 6. What is this?',
          options: [
            { text: 'Surplus', correct: false },
            { text: 'Equilibrium', correct: false },
            { text: 'Shortage', correct: true, damage: 25 },
            { text: 'Slope', correct: false },
          ],
          correctMsg: 'Yes! Customers want more than the shop has — a SHORTAGE!',
          wrongMsg: 'Not enough smoothies for everyone is a shortage!',
          projectile: '🍓',
        },
        {
          question: '⚖️ When buyers and sellers match, what is the market at?',
          options: [
            { text: 'Equilibrium', correct: true, damage: 25 },
            { text: 'Surplus', correct: false },
            { text: 'Shortage', correct: false },
            { text: 'Outage', correct: false },
          ],
          correctMsg: 'EQUILIBRIUM REACHED! The smoothie shop is balanced!',
          wrongMsg: 'Balance between buyers and sellers is called equilibrium!',
          projectile: '⚖️',
        },
      ]}
      badge={{ id: 'economics_crystal', name: 'Market Crystal', icon: '🍓' }}
    />
  );
}
