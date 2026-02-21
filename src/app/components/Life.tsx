import { Calendar, GraduationCap, Award, Heart } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Life() {
  const timeline = [
    {
      year: "1891",
      title: "Birth",
      description: "Born on April 14 in Mhow, Madhya Pradesh, to a Mahar (Dalit) family.",
    },
    {
      year: "1913",
      title: "Higher Education",
      description: "Went to the United States to study at Columbia University, earning multiple degrees including M.A. and Ph.D.",
    },
    {
      year: "1916",
      title: "London School of Economics",
      description: "Enrolled at the London School of Economics to pursue further studies.",
    },
    {
      year: "1923",
      title: "Legal Practice",
      description: "Started his legal practice and became an advocate for Dalit rights.",
    },
    {
      year: "1927",
      title: "Mahad Satyagraha",
      description: "Led the Mahad Satyagraha to fight for the right of untouchables to access public water.",
    },
    {
      year: "1947",
      title: "Law Minister",
      description: "Appointed as India's first Law Minister and Chairman of the Drafting Committee.",
    },
    {
      year: "1950",
      title: "Constitution Adoption",
      description: "The Constitution of India was adopted, establishing India as a sovereign democratic republic.",
    },
    {
      year: "1956",
      title: "Conversion to Buddhism",
      description: "Converted to Buddhism along with hundreds of thousands of followers, rejecting the caste system.",
    },
    {
      year: "1956",
      title: "Passing",
      description: "Passed away on December 6 in Delhi, leaving behind a monumental legacy.",
    },
  ];

  const qualities = [
    {
      icon: GraduationCap,
      title: "Scholar",
      description: "Earned doctorates from Columbia University and the University of London",
    },
    {
      icon: Award,
      title: "Reformer",
      description: "Fought tirelessly against caste discrimination and for social equality",
    },
    {
      icon: Heart,
      title: "Humanitarian",
      description: "Dedicated his life to uplifting the oppressed and marginalized",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-800 to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl mb-4">Life of Dr. B.R. Ambedkar</h1>
          <p className="text-xl text-blue-100">
            The inspiring journey of a champion of equality and justice
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl mb-6 text-gray-900">Early Life and Education</h2>
              <p className="text-gray-700 mb-4">
                Dr. Bhimrao Ramji Ambedkar was born on April 14, 1891, in Mhow, Madhya Pradesh. 
                Despite facing severe caste-based discrimination from an early age, his determination 
                to pursue education never wavered.
              </p>
              <p className="text-gray-700 mb-4">
                With the support of progressive leaders and his own extraordinary intellect, he became 
                one of the most educated Indians of his time, earning multiple degrees from prestigious 
                institutions including Columbia University and the London School of Economics.
              </p>
              <p className="text-gray-700">
                His education abroad exposed him to ideas of equality, democracy, and human rights, 
                which would shape his lifelong mission to create a just and equitable society in India.
              </p>
            </div>
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758939559862-88b843cc4c22?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBpbmRlcGVuZGVuY2UlMjBtb3ZlbWVudHxlbnwxfHx8fDE3NzE2MTc4Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Historical India"
                className="rounded-lg shadow-lg w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Qualities */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12 text-gray-900">
            A Multi-faceted Personality
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {qualities.map((quality) => {
              const Icon = quality.icon;
              return (
                <div key={quality.title} className="bg-white p-8 rounded-lg shadow-md text-center">
                  <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl mb-3 text-gray-900">{quality.title}</h3>
                  <p className="text-gray-600">{quality.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12 text-gray-900">Life Timeline</h2>
          <div className="space-y-8">
            {timeline.map((event, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-6 h-6" />
                  </div>
                  {index < timeline.length - 1 && (
                    <div className="w-0.5 h-full bg-blue-200 mt-2"></div>
                  )}
                </div>
                <div className="pb-8">
                  <div className="bg-blue-600 text-white inline-block px-4 py-1 rounded-full text-sm mb-2">
                    {event.year}
                  </div>
                  <h3 className="text-xl mb-2 text-gray-900">{event.title}</h3>
                  <p className="text-gray-600">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Legacy Section */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-8">His Enduring Legacy</h2>
          <p className="text-lg text-blue-100 mb-6">
            Dr. Ambedkar's contribution to India goes far beyond the Constitution. He was a 
            philosopher, economist, and social reformer who challenged the deeply entrenched 
            caste system and fought for the rights of women, workers, and the marginalized.
          </p>
          <p className="text-lg text-blue-100">
            His vision of an egalitarian society continues to inspire millions around the world. 
            He remains a symbol of resistance against oppression and a beacon of hope for social 
            justice.
          </p>
        </div>
      </section>
    </div>
  );
}
