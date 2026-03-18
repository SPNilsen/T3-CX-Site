import { Mail, Linkedin, Github, MapPin } from "lucide-react";

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20 w-full">
      <div className="glass-panel rounded-[3rem] overflow-hidden">
        <div className="h-48 bg-gradient-to-r from-primary/30 via-accent/30 to-background relative">
          <div className="absolute inset-0 backdrop-blur-xl bg-black/40" />
        </div>
        
        <div className="px-8 pb-12 sm:px-16 -mt-24 relative z-10">
          <div className="w-48 h-48 rounded-full border-4 border-background overflow-hidden bg-white/5 backdrop-blur-md shadow-2xl mb-8 mx-auto sm:mx-0">
             {/* Using an Unsplash fallback per instructions for generic avatars if no generated image present */}
             {/* headshot of a professional tech consultant */}
            <img 
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop" 
              alt="Sean Nilsen" 
              className="w-full h-full object-cover"
            />
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-white mb-2 text-center sm:text-left">
            Sean Nilsen
          </h1>
          <p className="text-xl text-primary font-medium mb-6 text-center sm:text-left">
            CX & Intelligent Enterprise Strategist
          </p>
          
          <div className="prose prose-invert prose-lg max-w-none text-white/70 mb-12">
            <p>
              Welcome to the CX Intelligence Hub. I am passionate about the intersection of customer experience, contact center technologies, and the intelligent enterprise. With deep expertise in elite vendors like Cisco Webex Contact Center, NiCE CXOne, and Genesys, my goal is to distill complex architectures into actionable strategies.
            </p>
            <p>
              Beyond the contact center, I explore collaboration tools, smart building systems, and wearables that define the modern employee experience.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a href="mailto:sean.nilsen.consulting@gmail.com" className="glass-button flex items-center justify-center sm:justify-start gap-3 p-4 rounded-2xl">
              <Mail className="w-5 h-5 text-primary" />
              <span>sean.nilsen.consulting@gmail.com</span>
            </a>
            <div className="glass-panel flex items-center justify-center sm:justify-start gap-3 p-4 rounded-2xl border-white/5 text-white/70">
              <MapPin className="w-5 h-5 text-accent" />
              <span>Global Consultant</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
