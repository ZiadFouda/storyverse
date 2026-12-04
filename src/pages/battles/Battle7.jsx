import StoryBattleTemplate from '../../components/StoryBattleTemplate';

export default function Battle7() {
  return (
    <StoryBattleTemplate
      worldId={7}
      subjectLabel="🏨 LEVEL 7 • FRENCH (MADAME RASHA)"
      bgStyle="radial-gradient(ellipse at top, #1e1b4b 0%, #312e81 50%, #050811 100%)"
      boss={{
        name: 'The Locked Hotel Doors',
        shortName: 'Hotel Door',
        emoji: '🏨',
        color: '#6366F1',
        maxHp: 100,
        subtitle: 'French Reservation Trial',
        teacherHint: 'Madame Rasha says: Complete the French hotel booking to unlock the doors and earn the Épée de la Prononciation!',
        intro: 'BOOK A ROOM TO ENTER! Speak French clearly at the reception desk to earn your key!',
        attackLines: [
          'Pour combien de personnes et de nuits ?',
          'Est-ce que le petit-déjeuner est inclus ?',
          'C’est à quel nom, Sophia ?',
        ],
      }}
      rounds={[
        {
          question: '🏨 How did Sophia ask to reserve a superior room in French?',
          options: [
            { text: 'Bonjour, je voudrais réserver une chambre supérieure.', correct: true, damage: 25 },
            { text: 'Au revoir, merci beaucoup.', correct: false },
            { text: 'Où est le terrain de football ?', correct: false },
            { text: 'Je veux un smoothie aux fraises.', correct: false },
          ],
          correctMsg: 'Parfait ! The receptionist smiled and asked how many people and nights!',
          wrongMsg: 'Remember: "je voudrais réserver une chambre supérieure"!',
          projectile: '🗝️',
        },
        {
          question: '🌙 "Pour trois personnes" and "Pour quatre nuits" mean:',
          options: [
            { text: 'For 2 people and 1 night', correct: false },
            { text: 'For 3 people and 4 nights', correct: true, damage: 25 },
            { text: 'For 4 people and 3 nights', correct: false },
            { text: 'For 10 people and 5 nights', correct: false },
          ],
          correctMsg: 'Tres bien! Trois = 3, Quatre = 4!',
          wrongMsg: 'Trois means 3 and quatre means 4!',
          projectile: '🌙',
        },
        {
          question: '🥐 Is breakfast (le petit-déjeuner) included, and what is the total price?',
          options: [
            { text: 'Yes, and it costs 10 coins', correct: false },
            { text: 'Yes, it is included for free', correct: false },
            { text: 'Non (Not included) — 1 200 € for all the nights', correct: true, damage: 25 },
            { text: 'Non — 50 € per night', correct: false },
          ],
          correctMsg: 'Exactement! "D’accord, merci — Au nom de Sophia!" Doors OPEN!',
          wrongMsg: 'The receptionist answered "Non" and "1 200 € pour toutes les nuits"!',
          projectile: '🥐',
        },
        {
          question: '⚔️ What glowing blue reward does Madame Rasha give Sophia in the lounge?',
          options: [
            { text: 'Épée de la Prononciation (Sword of Pronunciation) & 7th Crystal', correct: true, damage: 25 },
            { text: 'A pair of motion boots', correct: false },
            { text: 'A wireless router', correct: false },
            { text: 'A smooth wooden box', correct: false },
          ],
          correctMsg: 'VOUS AVEZ RELEVÉ LE DÉFI! Sword & 7th Crystal unlocked for The Final Door!',
          wrongMsg: 'Madame Rasha awards the Épée de la Prononciation and the 7th crystal!',
          projectile: '⚔️',
        },
      ]}
      badge={{ id: 'french_crystal', name: 'French Crystal & Sword', icon: '🏨' }}
    />
  );
}
