import { Code, Palette, Smartphone, Zap } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

export function About() {
  const skills = [
    'HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Tailwind CSS',
    'Node.js', 'Git', 'Responsive Design', 'UI/UX Design', 'API Integration'
  ];

  const highlights = [
    {
      icon: <Code className="w-8 h-8 text-blue-500" />,
      title: "Clean Code",
      description: "Writing maintainable and scalable code with best practices"
    },
    {
      icon: <Palette className="w-8 h-8 text-purple-500" />,
      title: "Modern Design",
      description: "Creating beautiful and intuitive user interfaces"
    },
    {
      icon: <Smartphone className="w-8 h-8 text-green-500" />,
      title: "Responsive",
      description: "Ensuring perfect display across all devices and screen sizes"
    },
    {
      icon: <Zap className="w-8 h-8 text-yellow-500" />,
      title: "Performance",
      description: "Optimizing applications for speed and better user experience"
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">About Me</h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Here you will find more information about me, what I do, and my current skills mostly in terms of
            programming and technology
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Get to know me */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-primary">Get to know me!</h3>
            <div className="space-y-4 text-gray-700">
              <p>
                I'm a <strong>Frontend Web Developer</strong> building the Front-end of Websites and Web Applications 
                that leads to the success of the overall product. Check out some of my work in the <strong>Projects</strong> section.
              </p>
              <p>
                I also like sharing content related to the stuff that I have learned over the years in <strong>Web Development</strong> 
                so it can help other people of the Dev Community. Feel free to Connect or Follow me on my 
                <strong> LinkedIn</strong> where I post useful content related to Web Development and Programming.
              </p>
              <p>
                I'm open to <strong>Job</strong> opportunities where I can contribute, learn and grow. If you have a good opportunity 
                that matches my skills and experience then don't hesitate to <strong>contact</strong> me.
              </p>
            </div>
          </div>

          {/* My Skills */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-primary">My Skills</h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <Badge 
                  key={index} 
                  variant="secondary" 
                  className="text-sm py-2 px-4 bg-gray-100 hover:bg-primary hover:text-white transition-colors duration-200 cursor-default"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="mb-4 flex justify-center">
                  {item.icon}
                </div>
                <h4 className="font-bold mb-2">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}