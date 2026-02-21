import { Mic, Calendar, MapPin, Play } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Speeches() {
  const speeches = [
    {
      title: "Annihilation of Caste",
      date: "1936",
      location: "Lahore (Undelivered)",
      description: "This powerful speech was written for the Annual Conference of Jat-Pat-Todak Mandal but was never delivered due to censorship demands. It became one of his most influential writings, challenging the very foundations of the caste system.",
      context: "Critique of Hindu orthodoxy and caste discrimination",
      impact: "Became a seminal text in anti-caste literature",
    },
    {
      title: "We Shall Have Our Revenge",
      date: "December 25, 1927",
      location: "Mahad, Maharashtra",
      description: "A fiery speech delivered after the burning of Manusmriti at the Mahad Satyagraha, declaring the resolve to fight against caste oppression through constitutional means.",
      context: "Mahad Satyagraha movement for temple entry rights",
      impact: "Galvanized the Dalit movement across India",
    },
    {
      title: "Prospects of Democracy in India",
      date: "1949",
      location: "All India Radio",
      description: "An analysis of the challenges facing Indian democracy and the importance of constitutional morality for its survival.",
      context: "Post-independence nation building",
      impact: "Highlighted the importance of democratic institutions",
    },
    {
      title: "Constituent Assembly Speech on Draft Constitution",
      date: "November 25, 1949",
      location: "New Delhi",
      description: "His closing speech as Chairman of the Drafting Committee, presenting the Draft Constitution and articulating his vision for India's future.",
      context: "Adoption of the Indian Constitution",
      impact: "Laid the foundation of constitutional democracy in India",
    },
    {
      title: "Grammar of Anarchy",
      date: "November 25, 1949",
      location: "Constituent Assembly",
      description: "Warning against the culture of bhakti or hero-worship in politics and emphasizing constitutional methods of social change.",
      context: "Final speech in the Constituent Assembly",
      impact: "Warned against the dangers of dictatorship and mob rule",
    },
    {
      title: "Buddha or Karl Marx",
      date: "1956",
      location: "Kathmandu, Nepal",
      description: "Comparing Buddhism and Communism as paths to social change, arguing for Buddhism as a more humane and comprehensive philosophy.",
      context: "International Buddhist conference",
      impact: "Influenced the Neo-Buddhist movement",
    },
    {
      title: "States and Minorities",
      date: "1947",
      location: "Constituent Assembly",
      description: "A comprehensive memorandum outlining constitutional safeguards for religious and social minorities in independent India.",
      context: "Debates on minority rights in the Constitution",
      impact: "Shaped provisions for minority protection",
    },
    {
      title: "The Philosophy of Hinduism",
      date: "1950",
      location: "Bombay",
      description: "A critical examination of Hindu philosophy and religious texts, questioning their compatibility with modern values of equality and justice.",
      context: "Religious reform discourse",
      impact: "Challenged orthodox interpretations of Hinduism",
    },
  ];

  const keyThemes = [
    {
      title: "Social Justice",
      description: "Advocating for the rights and dignity of marginalized communities",
      color: "bg-orange-500",
    },
    {
      title: "Constitutional Morality",
      description: "Emphasizing adherence to democratic principles and rule of law",
      color: "bg-blue-500",
    },
    {
      title: "Education & Empowerment",
      description: "Highlighting education as the path to liberation",
      color: "bg-green-500",
    },
    {
      title: "Religious Reform",
      description: "Challenging religious orthodoxy and promoting rational thought",
      color: "bg-purple-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-800 to-orange-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl mb-4">Speeches & Orations</h1>
          <p className="text-xl text-orange-100">
            Powerful words that inspired a nation and challenged injustice
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1695559564446-b54ad930ba34?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdWJsaWMlMjBzcGVha2luZyUyMG1pY3JvcGhvbmV8ZW58MXx8fHwxNzcxNTcwMjkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Public Speaking"
                className="rounded-lg shadow-lg w-full h-[400px] object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl mb-6 text-gray-900">The Power of Words</h2>
              <p className="text-gray-700 mb-4">
                Dr. Ambedkar was not only a brilliant writer but also a compelling orator. His 
                speeches combined scholarly rigor with passionate advocacy, making complex ideas 
                accessible to common people.
              </p>
              <p className="text-gray-700 mb-4">
                Whether addressing the Constituent Assembly, speaking at public rallies, or 
                delivering lectures at universities, his words carried the weight of both 
                intellectual authority and moral conviction.
              </p>
              <p className="text-gray-700">
                His speeches continue to resonate today, offering guidance on social justice, 
                democracy, and human rights.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Themes */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12 text-gray-900">Key Themes in His Speeches</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {keyThemes.map((theme) => (
              <div key={theme.title} className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className={`w-16 h-16 ${theme.color} text-white rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <Mic className="w-8 h-8" />
                </div>
                <h3 className="text-lg mb-2 text-gray-900">{theme.title}</h3>
                <p className="text-gray-600 text-sm">{theme.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notable Speeches */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12 text-gray-900">Notable Speeches</h2>
          <div className="space-y-6">
            {speeches.map((speech, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-lg shadow-md hover:shadow-lg transition-shadow p-6"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center">
                      <Mic className="w-8 h-8" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl mb-3 text-gray-900">{speech.title}</h3>
                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {speech.date}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {speech.location}
                      </div>
                    </div>
                    <p className="text-gray-700 mb-3">{speech.description}</p>
                    <div className="grid md:grid-cols-2 gap-4 mt-4">
                      <div>
                        <span className="text-sm text-gray-500">Context:</span>
                        <p className="text-sm text-gray-700">{speech.context}</p>
                      </div>
                      <div>
                        <span className="text-sm text-gray-500">Impact:</span>
                        <p className="text-sm text-gray-700">{speech.impact}</p>
                      </div>
                    </div>
                    <button className="mt-4 flex items-center gap-2 text-orange-600 hover:text-orange-700">
                      <Play className="w-4 h-4" />
                      Read Full Speech
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Famous Quote */}
      <section className="py-16 bg-orange-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Mic className="w-12 h-12 mx-auto mb-6 text-orange-300" />
            <blockquote className="text-2xl md:text-3xl italic mb-6">
              "Men are mortal. So are ideas. An idea needs propagation as much as a plant needs watering. 
              Otherwise both will wither and die."
            </blockquote>
            <p className="text-orange-200">— Dr. B.R. Ambedkar</p>
          </div>
        </div>
      </section>

      {/* Audio/Video Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-6 text-gray-900">
            Preserving His Voice
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            While few audio recordings of Dr. Ambedkar's speeches exist, his words have been preserved 
            through written transcripts and continue to be shared through various media. His speeches 
            remain as relevant today as they were when first delivered.
          </p>
          <div className="bg-white p-8 rounded-lg shadow-md text-center border border-gray-200">
            <div className="w-20 h-20 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Play className="w-10 h-10" />
            </div>
            <h3 className="text-xl mb-3 text-gray-900">Explore Audio & Video Archives</h3>
            <p className="text-gray-600 mb-6">
              Access rare recordings and documentary footage of Dr. Ambedkar's speeches and public addresses
            </p>
            <button className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors">
              Visit Archives
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
