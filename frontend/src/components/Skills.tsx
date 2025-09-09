import type { Skill } from '../types/portfolio';

interface SkillsProps {
  skills: Skill[];
}

export const Skills = ({ skills }: SkillsProps) => {
  // Group skills by category
  const skillsByCategory = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  const categoryLabels = {
    frontend: 'Frontend',
    backend: 'Backend',
    database: 'Database',
    tools: 'Tools & DevOps',
    other: 'Other'
  };

  const proficiencyColors = {
    beginner: 'bg-red-100 text-red-800',
    intermediate: 'bg-yellow-100 text-yellow-800',
    advanced: 'bg-blue-100 text-blue-800',
    expert: 'bg-green-100 text-green-800'
  };

  return (
    <section id="skills" className="py-16 bg-gradient-to-br from-white via-blue-50/20 to-purple-50/20 relative overflow-hidden">
      <div className="absolute -top-20 right-0 w-72 h-72 bg-gradient-to-r from-blue-400/20 to-purple-500/20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 left-0 w-72 h-72 bg-gradient-to-r from-pink-400/20 to-orange-400/20 rounded-full blur-3xl"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium mb-4">🧠 Skills & Technologies</div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">My <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Skillset</span></h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">A comprehensive overview of my technical expertise across modern web, IoT, AI/ML and infrastructure domains.</p>
        </div>

        {/* Skills by Category */}
        <div className="space-y-8">
          {Object.entries(skillsByCategory).map(([category, categorySkills]) => (
            <div key={category} className="animate-fade-in">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
                {categoryLabels[category as keyof typeof categoryLabels] || category}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categorySkills.map((skill) => (
                  <div
                    key={skill.id}
                    className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-lg font-semibold text-gray-900">
                        {skill.name}
                      </h4>
                      <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${proficiencyColors[skill.proficiency]}`}>
                        {skill.proficiency}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>{skill.yearsOfExperience} years experience</span>
                      {skill.icon && (
                        <div className="w-4 h-4 bg-gray-200 rounded flex items-center justify-center">
                          <span className="text-xs font-bold text-gray-600">
                            {skill.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Skills Summary */}
        <div className="mt-12 bg-primary-50 rounded-2xl p-6">
          <div className="text-center">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Continuous Learning
            </h3>
            <p className="text-lg text-gray-600 mb-6 max-w-3xl mx-auto">
              I'm passionate about staying up-to-date with the latest technologies and best practices. 
              I regularly work on personal projects and contribute to open-source to expand my skill set.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-primary-600 mb-2">
                  {skills.length}+
                </div>
                <div className="text-gray-600">Technologies</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-600 mb-2">
                  {Math.max(...skills.map(s => s.yearsOfExperience))}+
                </div>
                <div className="text-gray-600">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-600 mb-2">
                  {skills.filter(s => s.proficiency === 'expert' || s.proficiency === 'advanced').length}
                </div>
                <div className="text-gray-600">Advanced Skills</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
