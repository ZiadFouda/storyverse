import WorldLessonTemplate from '../components/WorldLessonTemplate';

export default function World7() {
  return (
    <WorldLessonTemplate
      worldId={7}
      emoji="🏨"
      titlePrefix="Level 7:"
      titleHighlight="The French Quest"
      bgGradient="bg-gradient-to-b from-[#1e1b4b] via-[#312e81] to-[#4338ca]"
      teacherId="madame-rasha"
      storyTitle="📖 The Tall, Elegant Hotel"
      introAudioCaption="Vous avez relevé le défi ; voici votre récompense ! Reserve a hotel room in French at the reception desk to enter the lounge and receive the Épée de la Prononciation and the 7th crystal!"
      storyLines={[
        { speaker: 'sophia', text: 'A tall, elegant hotel with sparkling glass doors! Why do the doors say "BOOK A ROOM TO ENTER"?' },
        { speaker: 'milo', text: 'Madame Rasha is inside the lounge with the glowing blue Épée de la Prononciation! You must speak to the receptionist in French first!', position: 'right' },
        { speaker: 'madame-rasha', text: 'Bonjour Sophia! Ask for "une chambre supérieure" with "un grand lit" for three people and four nights, then meet me in the lounge!' },
      ]}
      lessonHeading="🏨 French Hotel Dialogue & Vocabulary"
      factCards={[
        { icon: '🛎️', title: 'Booking the Room', text: '"Bonjour, je voudrais réserver une chambre supérieure" — Hello, I would like to book a superior room!' },
        { icon: '🌙', title: 'People & Nights', text: '"Pour trois personnes" (for 3 people) and "Pour quatre nuits" (for 4 nights).' },
        { icon: '🛏️', title: 'Bed & Breakfast', text: '"Un grand lit" (a large bed). "Est-ce que le petit-déjeuner est inclus ?" — Breakfast included? "Non."' },
        { icon: '💶', title: 'Cost, Name & Sword', text: '"Ça fait 1 200 € pour toutes les nuits." "Au nom de Sophia." Inside, Madame Rasha awards the bright blue Épée de la Prononciation!' },
      ]}
      realLifeTitle="⚔️ From the Story: Entering the Hotel Lounge"
      realLifeText='Once Sophia completed her French booking at the reception desk ("Au nom de Sophia"), the receptionist handed her the room key and the sparkling glass doors opened. In the lounge, Madame Rasha opened a glowing display case and handed her the bright blue Épée de la Prononciation and the 7th crystal!'
      lessonAudioCaption="Chambre supérieure, trois personnes, quatre nuits, un grand lit, 1 200 euros, au nom de Sophia — well done!"
      quizTitle="🏨 French Quest Quiz"
      questions={[
        {
          q: 'What message appeared on the sparkling glass hotel doors in Level 7?',
          options: ['BOOK A ROOM TO ENTER', 'EXIT NOW', 'NO ENTRY', 'FRICTION ZONE'],
          correct: 0,
          hint: 'Read what happened when Sophia and Milo reached the hotel entrance!',
          explanation: 'The glass doors stayed closed with the message: "BOOK A ROOM TO ENTER."',
        },
        {
          q: 'What kind of room and bed did Sophia ask for in French?',
          options: ['A superior room (chambre supérieure) with a large bed (un grand lit)', 'Two small rooms with bunk beds', 'A tent outside the hotel', 'A computer lab'],
          correct: 0,
          hint: 'Look at her lines: "une chambre supérieure" and "un grand lit"!',
          explanation: 'Sophia asked for "une chambre supérieure" (a superior room) and "un grand lit" (a large bed).',
        },
        {
          q: 'For how many people and how many nights did Sophia reserve the room?',
          options: ['3 people for 4 nights (trois personnes, quatre nuits)', '1 person for 2 nights', '5 people for 1 night', '4 people for 3 nights'],
          correct: 0,
          hint: 'Remember "trois personnes" and "quatre nuits"!',
          explanation: 'Sophia booked the room "pour trois personnes" (3 people) and "pour quatre nuits" (4 nights).',
        },
        {
          q: 'Was breakfast (le petit-déjeuner) included, and what was the total cost?',
          options: ['No (Non) — it cost 1 200 € for all the nights', 'Yes — it was completely free', 'Yes — it cost 50 coins', 'No — it cost 100 €'],
          correct: 0,
          hint: 'Remember what the receptionist replied after "Est-ce que le petit-déjeuner est inclus ?"',
          explanation: 'The receptionist answered "Non" (not included) and said "Ça fait 1 200 € pour toutes les nuits."',
        },
        {
          q: 'What glowing blue reward did Madame Rasha give Sophia in the hotel lounge?',
          options: ['Épée de la Prononciation (Sword of Pronunciation) + the 7th Crystal', 'A strawberry smoothie', 'An Ethernet cable', 'A rough carpet'],
          correct: 0,
          hint: 'Milo mentioned it right before they entered the hotel!',
          explanation: 'Madame Rasha opened the glowing display case and gave Sophia the bright blue Épée de la Prononciation alongside the 7th crystal!',
        },
      ]}
      badge={{ id: 'french_crystal', name: 'French Crystal & Sword', icon: '🏨' }}
      battleLabel="French Hotel Challenge"
    />
  );
}
