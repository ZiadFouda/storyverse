import StoryBattleTemplate from '../../components/StoryBattleTemplate';

export default function Battle6() {
  return (
    <StoryBattleTemplate
      worldId={6}
      subjectLabel="🧱 LEVEL 6 • MECHANICS (MR. RAMY)"
      bgStyle="radial-gradient(ellipse at top, #4c0519 0%, #3b0722 50%, #000 100%)"
      boss={{
        name: 'The Runaway Box',
        shortName: 'Box',
        emoji: '📦',
        color: '#EC4899',
        maxHp: 100,
        subtitle: 'Friction Force Trial',
        teacherHint: 'Mr. Ramy says: Use friction between touching surfaces to stop the sliding wooden box!',
        intro: 'I am sliding fast toward the gate! Smooth tiles cannot stop me!',
        attackLines: [
          'I slide easily across smooth surfaces!',
          'Which path creates the MOST friction?',
          'Slow me down before I hit the gate!',
        ],
      }}
      rounds={[
        {
          question: '🛑 What is friction?',
          options: [
            { text: 'A force between two touching surfaces that acts against sliding', correct: true, damage: 25 },
            { text: 'A type of Wi-Fi wave', correct: false },
            { text: 'A negative electron', correct: false },
            { text: 'A market surplus', correct: false },
          ],
          correctMsg: 'Yes! Friction pushes backward against the sliding box!',
          wrongMsg: 'Friction is the force between two touching surfaces that opposes sliding!',
          projectile: '🛑',
        },
        {
          question: '🧶 Which path creates the MOST friction to stop the box?',
          options: [
            { text: 'Smooth tiles', correct: false },
            { text: 'Rough carpet', correct: true, damage: 25 },
            { text: 'Smooth table', correct: false },
            { text: 'Ice', correct: false },
          ],
          correctMsg: 'The rough carpet slows the box down right away!',
          wrongMsg: 'Rough surfaces create more friction than smooth surfaces!',
          projectile: '🧶',
        },
        {
          question: '👟 How is friction HELPFUL in everyday life?',
          options: [
            { text: 'It wears out machine parts', correct: false },
            { text: 'It makes parts overheat', correct: false },
            { text: 'It helps shoes walk safely and bicycle brakes stop wheels', correct: true, damage: 25 },
            { text: 'It turns off lamps', correct: false },
          ],
          correctMsg: 'Spot on! Friction keeps us from slipping and stops bike wheels!',
          wrongMsg: 'Shoes and bicycle brakes rely on helpful friction!',
          projectile: '👟',
        },
        {
          question: '🔥 When can friction be UNHELPFUL?',
          options: [
            { text: 'When moving parts get warm and wear out', correct: true, damage: 25 },
            { text: 'When you walk without slipping', correct: false },
            { text: 'When brakes stop a bicycle', correct: false },
            { text: 'When carpet stops the sliding box', correct: false },
          ],
          correctMsg: 'BOX STOPPED! The 6th crystal is yours — The Final Door awaits!',
          wrongMsg: 'Too much friction in moving parts makes them warm and wear out!',
          projectile: '💎',
        },
      ]}
      badge={{ id: 'mechanics_crystal', name: 'Mechanics Crystal', icon: '🧱' }}
    />
  );
}
