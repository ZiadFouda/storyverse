import { motion } from 'framer-motion';

export default function AboutPage() {
  const members = [
    { name: '[Group Member 1 — Edit Name Here]', role: 'Role / Contribution' },
    { name: '[Group Member 2 — Edit Name Here]', role: 'Role / Contribution' },
    { name: '[Group Member 3 — Edit Name Here]', role: 'Role / Contribution' },
    { name: '[Group Member 4 — Edit Name Here]', role: 'Role / Contribution' },
    { name: '[Group Member 5 — Edit Name Here]', role: 'Role / Contribution' },
  ];

  const references = [
    '[Reference 1 — Add your reference here]',
    '[Reference 2 — Add your reference here]',
    '[Reference 3 — Add your reference here]',
    '[Reference 4 — Add your reference here]',
    '[Reference 5 — Add your reference here]',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a1628] via-[#173D72] to-[#0f2850] pt-16 sm:pt-20 relative px-3 sm:px-6">
      <div className="max-w-4xl mx-auto pb-20">
        <motion.div initial={{ opacity: 0, y: -15 }} animate={{ opacity: 1, y: 0 }} className="text-center py-6 sm:py-8">
          <h1 className="text-3xl sm:text-4xl md:text-3xl sm:text-5xl font-black text-white mb-2">📚 About the Book</h1>
          <p className="text-white/70 text-xs sm:text-base max-w-md mx-auto">Project background, team members, and reference credits</p>
        </motion.div>

        {/* Project Info */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 mb-6">
          <div className="text-center mb-6">
            <motion.div className="text-6xl mb-4" animate={{ rotate: [0, 5, -5, 0] }} transition={{ duration: 4, repeat: Infinity }}>🌟</motion.div>
            <h2 className="text-3xl font-bold text-white mb-1">STORYVERSE</h2>
            <p className="text-[#F5C94A] text-lg font-medium">Sophia’s Virtual Quest: Six Worlds of Discovery</p>
          </div>
          <div className="bg-white/5 rounded-xl p-5 border border-white/10">
            <h3 className="text-lg font-bold text-[#F5C94A] mb-3">Project Description</h3>
            <p className="text-white/70 text-sm leading-relaxed mb-3">
              STORYVERSE is an interactive Grade 6 educational adventure based on the storybook{' '}
              <em>Sophia’s Virtual Quest</em>. When Sophia puts on her birthday VR headset from her mom Andreia before studying,
              she gets trapped inside a virtual world and must earn six crystals to unlock the Final Door.
            </p>
            <p className="text-white/70 text-sm leading-relaxed mb-3">
              With Milo the flying cat by her side, Sophia learns from six teachers — Miss Sheeren (Physics),
              Mr. Mahmoud (Chemistry), Mr. Mohamed El Helw (Calculus), Ms. Mariam (Economics),
              Mr. Mohamed Sobhy (ICT), and Mr. Ramy (Mechanics).
            </p>
            <p className="text-white/70 text-sm leading-relaxed">
              This website brings the storybook to life with interactive lessons, boss challenges, and a distinct 3D quest for every subject.
            </p>
          </div>
        </motion.div>

        {/* Team */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 mb-6">
          <h2 className="text-xl font-bold text-white mb-4">👥 Group Members</h2>
          <p className="text-white/40 text-xs mb-4 italic">Edit the placeholder names below with your actual group member names.</p>
          <div className="space-y-3">
            {members.map((member, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                className="bg-white/5 rounded-xl p-4 border border-white/10 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#F5C94A] to-[#FF9478] flex items-center justify-center text-lg font-bold text-[#173D72]">
                  {i + 1}
                </div>
                <div>
                  <p className="text-white font-medium">{member.name}</p>
                  <p className="text-white/40 text-sm">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Project Details */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 mb-6">
          <h2 className="text-xl font-bold text-white mb-4">📋 Project Details</h2>
          <div className="grid md:grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4">
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <p className="text-white/50 text-sm">Project Type</p>
              <p className="text-white font-medium">Grade 12 Integrated Semester 1</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <p className="text-white/50 text-sm">Target Audience</p>
              <p className="text-white font-medium">Grade 6 Students</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <p className="text-white/50 text-sm">Subjects Covered</p>
              <p className="text-white font-medium">Physics, Chemistry, Calculus, Economics, ICT, Mechanics</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <p className="text-white/50 text-sm">Version</p>
              <p className="text-white font-medium">Version 1 — Testable Prototype</p>
            </div>
          </div>
        </motion.div>

        {/* Notes */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="bg-[#F5C94A]/10 rounded-2xl p-5 border border-[#F5C94A]/20 mb-6">
          <h3 className="text-lg font-bold text-[#F5C94A] mb-2">📝 Important Notes</h3>
          <ul className="text-white/60 text-sm space-y-2">
            <li>• World 4 (Market Mystery) currently uses Economics. Subject to teacher confirmation — may change to Statistics.</li>
            <li>• World 5 (Mechanics Workshop) content is pending teacher confirmation of the exact lesson.</li>
            <li>• Audio recordings are placeholders. AI-generated voices will be added in a future version.</li>
            <li>• This is Version 1 for testing purposes. Final version will include refined content and additional features.</li>
          </ul>
        </motion.div>

        {/* References */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
          <h2 className="text-xl font-bold text-white mb-4">📖 References</h2>
          <p className="text-white/40 text-xs mb-4 italic">Edit the placeholder references below with your actual sources.</p>
          <ol className="space-y-2">
            {references.map((ref, i) => (
              <li key={i} className="text-white/60 text-sm bg-white/5 rounded-lg p-3 border border-white/10">
                {i + 1}. {ref}
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </div>
  );
}
