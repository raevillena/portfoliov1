import type { Conference, Training } from '../types/portfolio';

interface ConferencesProps {
  conferences: Conference[];
  trainings: Training[];
}

export const Conferences = ({ conferences, trainings }: ConferencesProps) => {
  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Presenter':
      case 'Speaker':
        return 'bg-blue-100 text-blue-800';
      case 'Participant':
        return 'bg-green-100 text-green-800';
      case 'Attendee':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'International':
        return 'bg-purple-100 text-purple-800';
      case 'National':
        return 'bg-orange-100 text-orange-800';
      case 'Regional':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section id="conferences" className="py-24 bg-gradient-to-br from-white via-blue-50/20 to-purple-50/20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-r from-blue-400/20 to-purple-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-gradient-to-r from-pink-400/20 to-orange-400/20 rounded-full blur-3xl"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-4">🎤 Conferences</div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Conferences & <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Development</span></h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">Active participation in conferences, seminars, and training to stay current with industry and research.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Conferences */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center lg:text-left">
              Conferences & Presentations
            </h3>
            <div className="space-y-6">
              {conferences.map((conference) => (
                <div
                  key={conference.id}
                  className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors duration-200"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-lg font-semibold text-gray-900 flex-1">
                      {conference.title}
                    </h4>
                    <div className="flex space-x-2 ml-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(conference.type)}`}>
                        {conference.type}
                      </span>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getRoleColor(conference.role)}`}>
                        {conference.role}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600 mb-2">
                    <svg className="w-3 h-3 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {new Date(conference.date).toLocaleDateString('en-US', { 
                      month: 'long', 
                      year: 'numeric' 
                    })}
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600 mb-3">
                    <svg className="w-3 h-3 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {conference.location}
                  </div>
                  
                  {conference.description && (
                    <p className="text-sm text-gray-600">
                      {conference.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Trainings */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center lg:text-left">
              Professional Training & Development
            </h3>
            <div className="space-y-6">
              {trainings.map((training) => (
                <div
                  key={training.id}
                  className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors duration-200"
                >
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">
                    {training.title}
                  </h4>
                  
                  <div className="flex items-center text-sm text-gray-600 mb-2">
                    <svg className="w-3 h-3 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {new Date(training.date).toLocaleDateString('en-US', { 
                      month: 'long', 
                      year: 'numeric' 
                    })}
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                    <div className="flex items-center">
                      <svg className="w-3 h-3 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {training.duration}
                    </div>
                    {training.provider && (
                      <div className="flex items-center">
                        <svg className="w-3 h-3 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        {training.provider}
                      </div>
                    )}
                  </div>
                  
                  {training.description && (
                    <p className="text-sm text-gray-600">
                      {training.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="mt-16 bg-primary-50 rounded-2xl p-8">
          <div className="text-center">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              Professional Development Summary
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-primary-600 mb-2">
                  {conferences.length}
                </div>
                <div className="text-gray-600">Conferences</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-600 mb-2">
                  {conferences.filter(c => c.role === 'Presenter' || c.role === 'Speaker').length}
                </div>
                <div className="text-gray-600">Presentations</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-600 mb-2">
                  {trainings.length}
                </div>
                <div className="text-gray-600">Training Programs</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-600 mb-2">
                  {conferences.filter(c => c.type === 'International').length}
                </div>
                <div className="text-gray-600">International Events</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
