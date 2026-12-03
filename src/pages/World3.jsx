import WorldLessonTemplate from '../components/WorldLessonTemplate';

export default function World3() {
  return (
    <WorldLessonTemplate
      worldId={3}
      emoji="📐"
      titlePrefix="Level 3:"
      titleHighlight="The Calculus Quest"
      bgGradient="bg-gradient-to-b from-[#064e3b] via-[#065f46] to-[#047857]"
      teacherId="mr-helw"
      storyTitle="📖 The Curved Road & The Cart"
      introAudioCaption="Hello, I'm Mr. Mohamed El Helw, your calculus teacher! Today we will use derivatives and tangent lines to find how steep the curved road is at one exact point."
      storyLines={[
        { speaker: 'sophia', text: 'Rolling green hills and a long curved road! Wait — there is a Level 3?!' },
        { speaker: 'milo', text: 'This time it is Calculus! You must help this cart reach the glowing gate by finding how steep the curve is at one exact point!', position: 'right' },
        { speaker: 'mr-helw', text: "Don't worry! A derivative tells us the slope of the tangent line at that point. For y = x², we use y' = 2x!" },
      ]}
      lessonHeading="📐 Mr. Mohamed El Helw's Calculus Lesson"
      factCards={[
        { icon: '📈', title: 'What is a Derivative?', text: 'A derivative is a number that tells us how steep a curve is at one chosen point — not its height!' },
        { icon: '📏', title: 'Tangent Line', text: 'A straight line that touches the curve at one chosen point and follows the direction the curve is going there.' },
        { icon: '⛰️', title: 'What is Slope?', text: 'Slope tells us how much a line goes up or down for every 1 square it moves right. A flat line has a slope of 0.' },
        { icon: '🧮', title: "Using y = x² and y' = 2x", text: "At x = 1, the point is (1, 1) because 1 × 1 = 1. The derivative y' = 2x gives 2 × 1 = 2!" },
      ]}
      realLifeTitle="🛤️ From the Story: Choosing the Right Rail"
      realLifeText="Sophia saw three rails with slopes 0, 1, and 2. Because the derivative of y = x² at x = 1 is 2, she picked the rail that goes up 2 squares for every 1 square right — and the cart zoomed straight to the gate!"
      lessonAudioCaption="Remember: the point (1, 1) tells us where we are on the curve, while the derivative y prime equals 2 tells us how steep the curve is at that point!"
      quizTitle="📐 Calculus Quest Quiz"
      questions={[
        {
          q: 'What does a derivative tell us about a curve?',
          options: ['How steep the curve is at one chosen point', 'The color of the cart', 'How wide the road is', 'Only the highest point'],
          correct: 0,
          hint: 'Does it measure steepness or height?',
          explanation: 'A derivative is a number that tells us how steep a curve is at one chosen point.',
        },
        {
          q: 'What is a tangent line?',
          options: ['A straight line that touches a curve at one point', 'A curved roller coaster', 'A circle around a hill', 'A line with zero points'],
          correct: 0,
          hint: 'The road is curved, but the rail is...',
          explanation: 'A tangent line is a straight line that touches the curve at one point and follows its direction there.',
        },
        {
          q: 'If a line stays completely flat, what is its slope?',
          options: ['0', '2', '10', '1'],
          correct: 0,
          hint: 'It goes up 0 squares when moving to the right!',
          explanation: 'A flat line does not go up or down, so its slope is 0.',
        },
        {
          q: 'For the curve y = x², what is the point when x = 1?',
          options: ['(1, 1)', '(1, 2)', '(2, 1)', '(0, 0)'],
          correct: 0,
          hint: 'x² means x times x, so 1 × 1 = ?',
          explanation: 'When x = 1, y = 1 × 1 = 1, giving the point (1, 1) on the curve.',
        },
        {
          q: "Using y' = 2x, what is the slope of the tangent rail Sophia chose at x = 1?",
          options: ['2', '0', '1', '4'],
          correct: 0,
          hint: 'Put 1 in place of x in 2 × x!',
          explanation: "At x = 1, y' = 2 × 1 = 2, so the rail goes up 2 squares for every 1 square to the right!",
        },
      ]}
      badge={{ id: 'calculus_crystal', name: 'Calculus Crystal', icon: '📐' }}
      battleLabel="Calculus Boss Challenge"
    />
  );
}
