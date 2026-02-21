import { FileText, Download, Calendar } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Publications() {
  const publications = [
    {
      category: "Books",
      items: [
        {
          title: "Annihilation of Caste",
          year: "1936",
          description: "Undelivered speech critiquing the caste system",
          type: "Book",
        },
        {
          title: "The Buddha and His Dhamma",
          year: "1957",
          description: "Treatise on Buddhism and its philosophy",
          type: "Book",
        },
        {
          title: "Who Were the Shudras?",
          year: "1946",
          description: "Historical analysis of the Shudra caste",
          type: "Book",
        },
        {
          title: "The Untouchables: Who Were They and Why They Became Untouchables?",
          year: "1948",
          description: "Study on the origins of untouchability",
          type: "Book",
        },
        {
          title: "Pakistan or the Partition of India",
          year: "1940",
          description: "Analysis of India's partition",
          type: "Book",
        },
      ],
    },
    {
      category: "Research Papers & Theses",
      items: [
        {
          title: "Ancient Indian Commerce",
          year: "1916",
          description: "M.A. thesis submitted to Columbia University",
          type: "Thesis",
        },
        {
          title: "National Dividend of India – A Historic and Analytical Study",
          year: "1916",
          description: "Ph.D. thesis submitted to Columbia University",
          type: "Thesis",
        },
        {
          title: "The Problem of the Rupee: Its Origin and Its Solution",
          year: "1923",
          description: "D.Sc. thesis on Indian currency and finance",
          type: "Thesis",
        },
        {
          title: "The Evolution of Provincial Finance in British India",
          year: "1925",
          description: "Study on fiscal federalism in India",
          type: "Research",
        },
      ],
    },
    {
      category: "Periodicals & Journals",
      items: [
        {
          title: "Mooknayak (The Leader of the Silent)",
          year: "1920",
          description: "Marathi fortnightly newspaper",
          type: "Periodical",
        },
        {
          title: "Bahishkrit Bharat (Ostracized India)",
          year: "1927",
          description: "Marathi newspaper focused on Dalit issues",
          type: "Periodical",
        },
        {
          title: "Janata (The People)",
          year: "1930",
          description: "Marathi weekly newspaper",
          type: "Periodical",
        },
        {
          title: "Prabuddha Bharat (Enlightened India)",
          year: "1956",
          description: "Journal on Buddhism and social reform",
          type: "Journal",
        },
      ],
    },
    {
      category: "Constitutional & Legal Works",
      items: [
        {
          title: "States and Minorities",
          year: "1947",
          description: "Memorandum on safeguards for minorities",
          type: "Legal",
        },
        {
          title: "Grammar of Anarchy",
          year: "1949",
          description: "Speech on constitutional morality",
          type: "Legal",
        },
        {
          title: "The Hindu Code Bill",
          year: "1951",
          description: "Draft legislation for Hindu personal law reform",
          type: "Legal",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-800 to-green-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl mb-4">Publications</h1>
          <p className="text-xl text-green-100">
            A comprehensive collection of his academic and literary contributions
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl mb-6 text-gray-900">Extensive Body of Work</h2>
              <p className="text-gray-700 mb-4">
                Dr. Ambedkar's publications reflect his multifaceted genius – as an economist, 
                sociologist, jurist, historian, and philosopher. His writings addressed the most 
                pressing issues of his time and continue to be relevant today.
              </p>
              <p className="text-gray-700 mb-4">
                From academic theses on economics to passionate treatises on social reform, from 
                legal documents shaping India's constitution to philosophical explorations of 
                Buddhism, his work spans an impressive range of subjects.
              </p>
              <p className="text-gray-700">
                He also founded several newspapers and journals to spread awareness about social 
                injustice and mobilize public opinion for reform.
              </p>
            </div>
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1764352104384-15621992b7b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXN0b3JpY2FsJTIwZG9jdW1lbnRzJTIwcGFwZXJzfGVufDF8fHx8MTc3MTYxNzg3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Historical Documents"
                className="rounded-lg shadow-lg w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Publications by Category */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12 text-gray-900">
            Publications by Category
          </h2>
          <div className="space-y-12">
            {publications.map((category) => (
              <div key={category.category}>
                <h3 className="text-2xl mb-6 text-gray-900 flex items-center gap-3">
                  <FileText className="w-7 h-7 text-green-600" />
                  {category.category}
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.items.map((item) => (
                    <div
                      key={item.title}
                      className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">
                          {item.type}
                        </span>
                        <div className="flex items-center gap-1 text-gray-500 text-sm">
                          <Calendar className="w-4 h-4" />
                          {item.year}
                        </div>
                      </div>
                      <h4 className="text-lg mb-2 text-gray-900">{item.title}</h4>
                      <p className="text-gray-600 text-sm mb-4">{item.description}</p>
                      <button className="flex items-center gap-2 text-green-600 hover:text-green-700 text-sm">
                        <Download className="w-4 h-4" />
                        Learn More
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12 text-gray-900">Publication Statistics</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-green-50 rounded-lg">
              <div className="text-4xl text-green-600 mb-2">32+</div>
              <div className="text-gray-700">Books & Treatises</div>
            </div>
            <div className="text-center p-6 bg-green-50 rounded-lg">
              <div className="text-4xl text-green-600 mb-2">5</div>
              <div className="text-gray-700">Academic Degrees</div>
            </div>
            <div className="text-center p-6 bg-green-50 rounded-lg">
              <div className="text-4xl text-green-600 mb-2">4</div>
              <div className="text-gray-700">Newspapers Founded</div>
            </div>
            <div className="text-center p-6 bg-green-50 rounded-lg">
              <div className="text-4xl text-green-600 mb-2">9</div>
              <div className="text-gray-700">Languages Known</div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-green-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl mb-6">Access the Complete Works</h2>
          <p className="text-lg text-green-100 mb-8">
            Dr. Ambedkar's writings and speeches have been compiled into volumes by the Government 
            of Maharashtra. These works are essential reading for understanding India's social, 
            political, and constitutional history.
          </p>
          <button className="bg-white text-green-900 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors">
            Explore Full Archives
          </button>
        </div>
      </section>
    </div>
  );
}
