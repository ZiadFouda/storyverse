import StoryBattleTemplate from '../../components/StoryBattleTemplate';

export default function Battle5() {
  return (
    <StoryBattleTemplate
      worldId={5}
      subjectLabel="🌐 LEVEL 5 • ICT (MR. MOHAMED SOBHY)"
      bgStyle="radial-gradient(ellipse at top, #083344 0%, #0c4a6e 50%, #000 100%)"
      boss={{
        name: 'The Signal Jammer',
        shortName: 'Jammer',
        emoji: '📡',
        color: '#06B6D4',
        maxHp: 100,
        subtitle: 'Network Door Trial',
        teacherHint: 'Mr. Mohamed Sobhy says: Master wired and wireless networks to unlock the terminal!',
        intro: 'Two giant doors block your path! Which network uses cables and which uses radio waves?',
        attackLines: [
          'Walls and distance can weaken wireless signals!',
          'Ethernet and Fiber Optic carry data fast!',
          'Can you solve the terminal challenge?',
        ],
      }}
      rounds={[
        {
          question: '🌐 What is a computer network?',
          options: [
            { text: 'Two or more devices connected to communicate and share data', correct: true, damage: 25 },
            { text: 'A single mouse with no computer', correct: false },
            { text: 'A smoothie stand', correct: false },
            { text: 'A wooden box', correct: false },
          ],
          correctMsg: 'Correct! Networks let devices share files, videos, and printers!',
          wrongMsg: 'A network connects two or more devices to share data!',
          projectile: '🌐',
        },
        {
          question: '🔌 Which network uses physical cables like Ethernet or Fiber Optic?',
          options: [
            { text: 'Wireless network', correct: false },
            { text: 'Wired network', correct: true, damage: 25 },
            { text: 'Radio wave network', correct: false },
            { text: 'Friction network', correct: false },
          ],
          correctMsg: 'Right! Wired networks give a fast, stable connection!',
          wrongMsg: 'Physical cables belong to a wired network!',
          projectile: '🔌',
        },
        {
          question: '📶 How does a WIRELESS network (Wi-Fi) send data?',
          options: [
            { text: 'Through Ethernet cords', correct: false },
            { text: 'Through wooden blocks', correct: false },
            { text: 'Through invisible radio waves', correct: true, damage: 25 },
            { text: 'Through protons', correct: false },
          ],
          correctMsg: 'Wi-Fi signal boosted! Radio waves connect laptops and phones freely!',
          wrongMsg: 'Wireless networks use invisible radio waves!',
          projectile: '📶',
        },
        {
          question: '🧱 What can weaken a wireless (Wi-Fi) signal?',
          options: [
            { text: 'Walls, distance, and interference', correct: true, damage: 25 },
            { text: 'Using a router', correct: false },
            { text: 'Sharing a printer', correct: false },
            { text: 'Having a wired desktop', correct: false },
          ],
          correctMsg: 'TERMINAL UNLOCKED! Both network doors glow into a portal!',
          wrongMsg: 'Walls, distance, and interference weaken wireless signals!',
          projectile: '💻',
        },
      ]}
      badge={{ id: 'ict_crystal', name: 'Network Crystal', icon: '🌐' }}
    />
  );
}
