import { Link } from "react-router";
import { BookOpen, FileText, Mic, ImageIcon, User } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Home() {
  const features = [
    {
      title: "Life",
      description: "Explore the extraordinary journey of Dr. Ambedkar from his early life to becoming the architect of the Indian Constitution.",
      icon: User,
      path: "/life",
      color: "bg-blue-500",
    },
    {
      title: "Literature",
      description: "Discover his profound writings that challenged social injustice and advocated for equality and human rights.",
      icon: BookOpen,
      path: "/literature",
      color: "bg-purple-500",
    },
    {
      title: "Publications",
      description: "Browse through his extensive collection of books, articles, and research papers that shaped modern India.",
      icon: FileText,
      path: "/publications",
      color: "bg-green-500",
    },
    {
      title: "Speeches",
      description: "Listen to and read his powerful speeches that inspired millions and advocated for social reform.",
      icon: Mic,
      path: "/speeches",
      color: "bg-orange-500",
    },
    {
      title: "Gallery",
      description: "View rare photographs and images documenting his life, work, and lasting legacy.",
      icon: ImageIcon,
      path: "/gallery",
      color: "bg-red-500",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6">
                Dr. B.R. Ambedkar
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 mb-4">
                Architect of the Indian Constitution
              </p>
              <p className="text-lg text-blue-200 mb-8">
                A visionary leader, scholar, and social reformer who dedicated his life to
                fighting for equality, justice, and the rights of the oppressed.
              </p>
              <Link
                to="/life"
                className="inline-block bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                Explore His Life
              </Link>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1763966673002-ef8c12eb02cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxEciUyMEJSJTIwQW1iZWRrYXIlMjBzdGF0dWUlMjBtb251bWVudHxlbnwxfHx8fDE3NzE2MTc4NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Dr. B.R. Ambedkar Monument"
                className="rounded-lg shadow-2xl w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Achievements */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl text-center mb-12 text-gray-900">
            Key Achievements
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-blue-50 rounded-lg">
              <div className="w-16 h-16 bg-blue-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                📜
              </div>
              <h3 className="text-xl mb-3 text-gray-900">Constitution of India</h3>
              <p className="text-gray-600">
                Chairman of the Drafting Committee of the Indian Constitution
              </p>
            </div>
            <div className="text-center p-6 bg-purple-50 rounded-lg">
              <div className="w-16 h-16 bg-purple-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                🎓
              </div>
              <h3 className="text-xl mb-3 text-gray-900">Scholar & Economist</h3>
              <p className="text-gray-600">
                Earned doctorates from Columbia University and London School of Economics
              </p>
            </div>
            <div className="text-center p-6 bg-green-50 rounded-lg">
              <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                ⚖️
              </div>
              <h3 className="text-xl mb-3 text-gray-900">Social Reformer</h3>
              <p className="text-gray-600">
                Campaigned against social discrimination and fought for women's rights
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl text-center mb-4 text-gray-900">
            Explore His Legacy
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Discover the life, work, and enduring impact of one of India's greatest leaders
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.slice(0, 3).map((feature) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={feature.path}
                  to={feature.path}
                  className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow border border-gray-200"
                >
                  <div className={`w-12 h-12 ${feature.color} text-white rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl mb-3 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </Link>
              );
            })}
          </div>
          <div className="grid md:grid-cols-2 gap-8 mt-8 max-w-4xl mx-auto">
            {features.slice(3).map((feature) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={feature.path}
                  to={feature.path}
                  className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow border border-gray-200"
                >
                  <div className={`w-12 h-12 ${feature.color} text-white rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl mb-3 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <blockquote className="text-2xl md:text-3xl italic mb-6">
            "Cultivation of mind should be the ultimate aim of human existence."
          </blockquote>
          <p className="text-blue-200">— Dr. B.R. Ambedkar</p>
        </div>
      </section>
    </div>
  );
}
