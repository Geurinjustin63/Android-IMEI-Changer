import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";

export default function AboutPage() {
  const features = [
    {
      title: "IMEI Generation",
      description: "Generate mathematically valid IMEI numbers using industry-standard algorithms",
      icon: "⚙️",
      technical: "Luhn Algorithm Implementation"
    },
    {
      title: "IMEI Validation", 
      description: "Validate format, structure, and checksum with detailed error reporting",
      icon: "✅",
      technical: "Real-time Format & Checksum Validation"
    },
    {
      title: "TAC Database",
      description: "Comprehensive Type Allocation Code database for device identification",
      icon: "📊",
      technical: "Manufacturer & Device Type Lookup"
    },
    {
      title: "Educational Content",
      description: "Learn about mobile security and device identification systems",
      icon: "📚",
      technical: "Security Research & Analysis"
    }
  ];

  const legalPoints = [
    "This application is for educational and security research purposes only",
    "No actual device IMEI numbers are modified or changed",
    "Changing device identifiers may be illegal in many jurisdictions",
    "Always comply with local laws and regulations",
    "Use responsibly for learning and authorized security research",
    "Not intended for circumventing security measures or illegal activities"
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-white flex items-center justify-center gap-3">
          <span className="text-5xl">📚</span>
          About IMEI Tools
        </h1>
        <p className="text-slate-300 text-lg max-w-4xl mx-auto leading-relaxed">
          Educational web application for understanding International Mobile Equipment Identity (IMEI) 
          technology, generation, and validation. Designed for security researchers, students, and 
          professionals interested in mobile device identification systems.
        </p>
      </div>

      {/* What is IMEI Section */}
      <Card className="bg-slate-800/50 border-slate-600">
        <CardHeader>
          <CardTitle className="text-blue-400 flex items-center gap-2">
            <span>📱</span>
            What is IMEI?
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-slate-300 leading-relaxed">
            <strong className="text-blue-300">IMEI</strong> (International Mobile Equipment Identity) 
            is a unique 15-digit number assigned to every mobile device. It serves as a fingerprint 
            for mobile phones and other cellular devices, enabling identification and tracking by 
            network operators and regulatory authorities.
          </p>
          
          <div className="bg-slate-700/30 rounded-lg p-4">
            <h4 className="text-slate-200 font-semibold mb-3">IMEI Structure (15 digits):</h4>
            <div className="space-y-2 font-mono text-sm">
              <div className="flex items-center justify-between">
                <span className="text-blue-300">TAC (Type Allocation Code)</span>
                <Badge variant="outline">8 digits</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-green-300">SNR (Serial Number)</span>
                <Badge variant="outline">6 digits</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-purple-300">Check Digit (Luhn)</span>
                <Badge variant="outline">1 digit</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Features Overview */}
      <Card className="bg-slate-800/50 border-slate-600">
        <CardHeader>
          <CardTitle className="text-purple-400 flex items-center gap-2">
            <span>🎯</span>
            Application Features
          </CardTitle>
          <CardDescription>
            Comprehensive tools for IMEI analysis and education
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="bg-slate-700/30 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <div className="text-2xl">{feature.icon}</div>
                  <div className="space-y-2">
                    <h4 className="text-slate-200 font-semibold">{feature.title}</h4>
                    <p className="text-slate-400 text-sm">{feature.description}</p>
                    <Badge className="bg-slate-600 text-slate-200 text-xs">
                      {feature.technical}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Technical Implementation */}
      <Card className="bg-slate-800/50 border-slate-600">
        <CardHeader>
          <CardTitle className="text-green-400 flex items-center gap-2">
            <span>🔬</span>
            Technical Implementation
          </CardTitle>
          <CardDescription>
            Algorithm and technology details
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Luhn Algorithm */}
            <div className="bg-slate-700/30 rounded-lg p-4">
              <h4 className="text-green-300 font-semibold mb-3 flex items-center gap-2">
                🧮 Luhn Algorithm
              </h4>
              <p className="text-slate-400 text-sm mb-3">
                Mathematical checksum algorithm used to validate IMEI numbers and detect input errors.
              </p>
              <div className="bg-slate-800/50 p-3 rounded font-mono text-xs text-slate-300">
                <div>1. Double every second digit from right</div>
                <div>2. Subtract 9 if result {`>`} 9</div>
                <div>3. Sum all digits</div>
                <div>4. Check digit = (10 - sum%10) % 10</div>
              </div>
            </div>

            {/* TAC Database */}
            <div className="bg-slate-700/30 rounded-lg p-4">
              <h4 className="text-blue-300 font-semibold mb-3 flex items-center gap-2">
                📊 TAC Database
              </h4>
              <p className="text-slate-400 text-sm mb-3">
                Comprehensive database mapping TAC codes to manufacturers and device models.
              </p>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Apple iPhone</span>
                  <span className="text-slate-300 font-mono">35209406</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Samsung Galaxy</span>
                  <span className="text-slate-300 font-mono">35398907</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Google Pixel</span>
                  <span className="text-slate-300 font-mono">86812803</span>
                </div>
              </div>
            </div>
          </div>

          {/* Technology Stack */}
          <div className="bg-slate-700/30 rounded-lg p-4">
            <h4 className="text-orange-300 font-semibold mb-3 flex items-center gap-2">
              💻 Technology Stack
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <Badge className="bg-blue-600 hover:bg-blue-700 justify-center">Next.js</Badge>
              <Badge className="bg-blue-500 hover:bg-blue-600 justify-center">TypeScript</Badge>
              <Badge className="bg-teal-600 hover:bg-teal-700 justify-center">Tailwind CSS</Badge>
              <Badge className="bg-purple-600 hover:bg-purple-700 justify-center">shadcn/ui</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Legal & Ethical Notice */}
      <Alert className="bg-red-900/20 border-red-500/30">
        <div className="flex items-start space-x-3">
          <div className="text-3xl text-red-400">⚖️</div>
          <div>
            <AlertDescription className="text-red-200">
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-red-300">Legal & Ethical Guidelines</h3>
                <ul className="space-y-2 text-sm">
                  {legalPoints.map((point, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="text-red-400 mt-0.5">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-red-800/30 p-3 rounded mt-4">
                  <p className="font-semibold text-red-300 mb-1">Important Disclaimer:</p>
                  <p className="text-sm">
                    This tool is provided for educational purposes only. The developers are not 
                    responsible for any misuse or illegal activities. Users are solely responsible 
                    for ensuring compliance with applicable laws and regulations.
                  </p>
                </div>
              </div>
            </AlertDescription>
          </div>
        </div>
      </Alert>

      {/* Contact & Support */}
      <Card className="bg-slate-800/50 border-slate-600">
        <CardHeader>
          <CardTitle className="text-cyan-400 flex items-center gap-2">
            <span>📞</span>
            Contact & Support
          </CardTitle>
          <CardDescription>
            Get in touch with the development team
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-700/30 rounded p-4 text-center">
              <div className="text-2xl mb-2">📧</div>
              <div className="text-slate-300 text-sm">Email</div>
              <div className="text-slate-400 text-xs">tylerblackout17@gmail.com</div>
            </div>
            <div className="bg-slate-700/30 rounded p-4 text-center">
              <div className="text-2xl mb-2">💬</div>
              <div className="text-slate-300 text-sm">Telegram</div>
              <div className="text-slate-400 text-xs">@secdet17</div>
            </div>
            <div className="bg-slate-700/30 rounded p-4 text-center">
              <div className="text-2xl mb-2">👥</div>
              <div className="text-slate-300 text-sm">Group</div>
              <div className="text-slate-400 text-xs">t.me/secdet_team</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Attribution */}
      <Card className="bg-slate-800/50 border-slate-600">
        <CardContent className="pt-6 text-center">
          <p className="text-slate-400 text-sm">
            Created by <span className="text-slate-300 font-semibold">SecDet Samurai</span>
          </p>
          <p className="text-slate-500 text-xs mt-2">
            Educational Research Tool • Security Analysis • IMEI Technology
          </p>
        </CardContent>
      </Card>
    </div>
  );
}