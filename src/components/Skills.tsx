import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Skills = () => {
  const skillCategories = [
    {
      title: "Programlama & Veri",
      skills: ["Python", "NumPy", "Pandas", "Scikit-learn", "TensorFlow", "SQL", "PostgreSQL"]
    },
    {
      title: "AI & Machine Learning",
      skills: ["Forecasting", "Customer Segmentation", "NLP", "Chatbot Development", "N8N Automation"]
    },
    {
      title: "No-Code & Low-Code",
      skills: ["Adalo", "FlutterFlow", "Bubble", "Make", "Zapier"]
    },
    {
      title: "GIS Teknolojileri",
      skills: ["ArcGIS", "QGIS", "GeoServer", "OpenLayers", "Leaflet", "Google Earth Engine"]
    },
    {
      title: "Proje Yönetimi",
      skills: ["Jira", "Trello", "Notion", "Asana", "ClickUp", "Agile", "Scrum", "Kanban"]
    },
    {
      title: "Veri Analizi",
      skills: ["Mixpanel", "Google Analytics", "MongoDB", "Data Visualization"]
    }
  ];

  return (
    <section id="skills" className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/20 to-background" />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Yetenekler
          </h2>
          <div className="w-20 h-1 bg-gradient-accent mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <Card 
              key={index} 
              className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all hover:shadow-glow animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="text-xl font-bold mb-4 text-foreground flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary animate-glow-pulse" />
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <Badge 
                    key={skillIndex} 
                    variant="secondary"
                    className="bg-secondary/50 hover:bg-primary/20 hover:text-primary border border-primary/20 transition-all cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
