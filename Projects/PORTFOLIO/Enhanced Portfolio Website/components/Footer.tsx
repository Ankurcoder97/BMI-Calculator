import { Heart, ArrowUp } from 'lucide-react';
import { Button } from './ui/button';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary text-white py-12">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <div className="mb-8">
            <Button
              onClick={scrollToTop}
              variant="outline"
              size="sm"
              className="bg-transparent border-white text-white hover:bg-white hover:text-primary"
            >
              <ArrowUp className="w-4 h-4 mr-2" />
              Back to Top
            </Button>
          </div>

          <div className="mb-6">
            <h3 className="text-2xl font-bold mb-2">ANKUR BANERJEE</h3>
            <p className="text-gray-300">
              A Frontend focused Web Developer building the Frontend of Websites and Web Applications 
              that leads to the success of the overall product
            </p>
          </div>

          <div className="border-t border-gray-600 pt-6">
            <p className="flex items-center justify-center gap-2 text-sm text-gray-300">
              © 2024 Ankur Banerjee. Made with <Heart className="w-4 h-4 text-red-500" /> by Ankur Banerjee
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}