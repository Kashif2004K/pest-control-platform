import LeadForm from './components/LeadForm';
import Services from './components/Services';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner Section */}
      <header className="bg-blue-900 text-white py-12 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          EcoShield Pest Solutions
        </h1>
        <p className="mt-4 text-xl text-blue-200 max-w-2xl mx-auto">
          Fast, safe, and professional automated pest control services. Get an immediate quote or book online.
        </p>
      </header>

      {/* Main Content Area */}
      <main className="container mx-auto px-4 py-8">
        <Services />
        <LeadForm />
      </main>
    </div>
  );
}