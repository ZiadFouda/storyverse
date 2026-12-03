import WorldLessonTemplate from '../components/WorldLessonTemplate';

export default function World4() {
  return (
    <WorldLessonTemplate
      worldId={4}
      emoji="🍓"
      titlePrefix="Level 4:"
      titleHighlight="The Economics Quest"
      bgGradient="bg-gradient-to-b from-[#78350f] via-[#b45309] to-[#d97706]"
      teacherId="ms-mariam"
      storyTitle="📖 The Strawberry Smoothie Stand"
      introAudioCaption="Hello, Sophia! I'm Ms. Mariam, your economics teacher. Let's help the Strawberry Smoothie stand balance supply, demand, surplus, and shortage!"
      storyLines={[
        { speaker: 'sophia', text: 'Ten coins for a Strawberry Smoothie?! That is too expensive for me — I will skip it!' },
        { speaker: 'milo', text: 'Look! Other kids are walking away too, and the seller has 20 smoothies left over!', position: 'right' },
        { speaker: 'ms-mariam', text: 'That is a surplus! Lowering the price to 5 coins increases demand. Let us learn all five key terms to reach equilibrium!' },
      ]}
      lessonHeading="🍓 Ms. Mariam's Economics Lesson"
      factCards={[
        { icon: '🛍️', title: 'Demand & Price', text: 'Demand is how many people want to buy something and can afford it. When the price goes down, more people usually buy!' },
        { icon: '🥤', title: 'Supply', text: 'Supply is how much a seller has made and ready to sell — like the 20 smoothies at the stand.' },
        { icon: '📦', title: 'Surplus vs. Shortage', text: 'SURPLUS = extra items left over (20 smoothies, 5 buyers). SHORTAGE = buyers want more than the shop has (15 buyers, 6 smoothies).' },
        { icon: '⚖️', title: 'Equilibrium', text: 'When the amount customers want to buy matches the amount the seller has for sale, the market is balanced at equilibrium!' },
      ]}
      realLifeTitle="🎉 From the Story: Fixing the Smoothie Shop"
      realLifeText="First, lowering the price from 10 coins to 5 coins fixed the surplus. The next day, during the sports festival, 15 customers wanted smoothies when there were only 6 — a shortage! Blending more smoothies brought the shop to equilibrium."
      lessonAudioCaption="Remember these five key terms: demand, supply, surplus, shortage, and equilibrium!"
      quizTitle="🍓 Economics Quest Quiz"
      questions={[
        {
          q: 'What does "demand" mean?',
          options: ['How many people want to buy something and can afford it', 'How many smoothies the seller made', 'Extra items left over', 'The color of the shop'],
          correct: 0,
          hint: 'Demand is all about the customers!',
          explanation: 'Demand means how many people want to buy something and can afford it.',
        },
        {
          q: 'When the seller lowered the smoothie price from 10 coins to 5 coins, what happened?',
          options: ['More kids wanted to buy a smoothie', 'Nobody wanted smoothies', 'The stand closed forever', 'The smoothies melted'],
          correct: 0,
          hint: 'Usually, when the price goes down...',
          explanation: 'Lower prices encourage more people to buy, increasing demand!',
        },
        {
          q: 'The seller had 20 smoothies, but only 5 kids bought them. What is this called?',
          options: ['Surplus', 'Shortage', 'Equilibrium', 'Friction'],
          correct: 0,
          hint: 'There were extra smoothies left over!',
          explanation: 'A surplus means there are extra products left over because not enough people are buying them.',
        },
        {
          q: 'During the sports festival, 15 customers wanted smoothies, but the shop only had 6. What is that?',
          options: ['Shortage', 'Surplus', 'Equilibrium', 'Balanced force'],
          correct: 0,
          hint: 'People wanted to buy MORE than the shop had!',
          explanation: 'A shortage means people want to buy more than the shop has available.',
        },
        {
          q: 'What is it called when buyers and sellers match and the market is balanced?',
          options: ['Equilibrium', 'Surplus', 'Shortage', 'Tangent'],
          correct: 0,
          hint: 'It is a fancy word for a balance between buyers and sellers!',
          explanation: 'Equilibrium means the amount customers want to buy matches the amount the seller has for sale.',
        },
      ]}
      badge={{ id: 'economics_crystal', name: 'Market Crystal', icon: '🍓' }}
      battleLabel="Economics Boss Challenge"
    />
  );
}
