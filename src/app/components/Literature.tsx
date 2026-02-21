import { BookOpen, Quote } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Literature() {
  const majorWorks = [
    {
      title: "Annihilation of Caste",
      year: "1936",
      description: "A powerful critique of the Hindu caste system and a call for its complete abolition. This undelivered speech became one of the most influential texts on caste discrimination.",
      themes: ["Social Justice", "Equality", "Reform"],
    },
    {
      title: "The Buddha and His Dhamma",
      year: "1957",
      description: "Dr. Ambedkar's magnum opus on Buddhism, presenting it as a rational and egalitarian philosophy. Published posthumously, it remains a cornerstone text for Neo-Buddhism.",
      themes: ["Buddhism", "Philosophy", "Rationalism"],
    },
    {
      title: "Who Were the Shudras?",
      year: "1946",
      description: "A scholarly examination of the origins and historical evolution of the Shudra caste in Hindu society, challenging traditional narratives.",
      themes: ["History", "Caste System", "Research"],
    },
    {
      title: "The Untouchables",
      year: "1948",
      description: "An anthropological and historical study exploring the origins of untouchability in India and its devastating social consequences.",
      themes: ["Anthropology", "Social History", "Discrimination"],
    },
    {
      title: "Pakistan or the Partition of India",
      year: "1940",
      description: "A detailed analysis of the political situation leading to India's partition, examining Hindu-Muslim relations and the two-nation theory.",
      themes: ["Politics", "Partition", "Analysis"],
    },
    {
      title: "States and Minorities",
      year: "1947",
      description: "A memorandum submitted to the Constituent Assembly outlining safeguards for minorities in independent India.",
      themes: ["Constitutional Law", "Minority Rights", "Democracy"],
    },
  ];

  const literaryThemes = [
    {
      title: "Social Equality",
      description: "Challenging caste discrimination and advocating for equal rights for all citizens",
    },
    {
      title: "Education",
      description: "Emphasizing education as the key to liberation and social mobility",
    },
    {
      title: "Women's Rights",
      description: "Advocating for gender equality and women's empowerment",
    },
    {
      title: "Economic Justice",
      description: "Analyzing economic systems and their impact on marginalized communities",
    },
  ];

  const quotes = [
    "I like the religion that teaches liberty, equality and fraternity.",
    "Lost rights are never regained by appeals to the conscience of the usurpers, but by relentless struggle.",
    "Educate, Agitate, Organize.",
    "We must stand on our own feet and fight as best as we can for our rights.",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-800 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl mb-4">Literary Works</h1>
          <p className="text-xl text-purple-100">
            Exploring the profound writings of a visionary thinker
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1763368230669-3a2e97368032?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwYm9va3MlMjBsaWJyYXJ5fGVufDF8fHx8MTc3MTYxNzg3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Books and Literature"
                className="rounded-lg shadow-lg w-full h-[400px] object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl mb-6 text-gray-900">A Prolific Scholar</h2>
              <p className="text-gray-700 mb-4">
                Dr. Ambedkar was not just a political leader but also a prolific writer and scholar. 
                His literary works span various subjects including sociology, economics, law, religion, 
                and philosophy.
              </p>
              <p className="text-gray-700 mb-4">
                His writings combined rigorous academic research with passionate advocacy for social 
                justice. Through his books, essays, and articles, he challenged oppressive systems 
                and articulated a vision of an egalitarian society.
              </p>
              <p className="text-gray-700">
                His literary legacy continues to inspire scholars, activists, and readers worldwide, 
                offering insights into India's social fabric and pathways toward justice.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Major Works */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12 text-gray-900">Major Literary Works</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {majorWorks.map((work) => (
              <div key={work.title} className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm">
                    {work.year}
                  </div>
                </div>
                <h3 className="text-xl mb-3 text-gray-900">{work.title}</h3>
                <p className="text-gray-600 mb-4">{work.description}</p>
                <div className="flex flex-wrap gap-2">
                  {work.themes.map((theme) => (
                    <span
                      key={theme}
                      className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-xs"
                    >
                      {theme}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Literary Themes */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12 text-gray-900">Key Themes in His Writing</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {literaryThemes.map((theme) => (
              <div key={theme.title} className="flex gap-4 p-6 bg-purple-50 rounded-lg">
                <div className="w-12 h-12 bg-purple-600 text-white rounded-lg flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl mb-2 text-gray-900">{theme.title}</h3>
                  <p className="text-gray-600">{theme.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quotes Section */}
      <section className="py-16 bg-purple-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12">Memorable Quotes</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {quotes.map((quote, index) => (
              <div key={index} className="bg-purple-800 p-6 rounded-lg">
                <Quote className="w-8 h-8 text-purple-300 mb-4" />
                <p className="text-lg italic">{quote}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
