import React, { useState, useEffect } from 'react';
import { FiBook, FiVideo, FiFileText, FiTool, FiRefreshCw } from 'react-icons/fi';
import { tutorialResources } from '../data/tutorialResources';
import axios from 'axios';

export default function Resources() {
  const [activeTab, setActiveTab] = useState('planner');
  const [diseaseInput, setDiseaseInput] = useState('');
  const [diagnosisResult, setDiagnosisResult] = useState(null);
  const [plannerData, setPlannerData] = useState({ beds: [] });
  const [resources, setResources] = useState({
    articles: [],
    videos: [],
    guides: [],
  });

  // Fetch resources from backend on tab switch
  useEffect(() => {
    if (activeTab === 'resources') {
      axios
        .get('http://localhost:8080/resources/getResources')
        .then(({ data }) => {
          setResources({
            articles: data.filter(r => r.type === 'article'),
            videos:   data.filter(r => r.type === 'video'),
            guides:   data.filter(r => r.type === 'guide'),
          });
        })
        .catch(console.error);
    }
  }, [activeTab]);

  const diagnoseDisease = async () => {
    if (!diseaseInput.trim()) return;
    setDiagnosisResult('Analyzing symptoms...');
    try {
      const res = await fetch('http://localhost:8080/plant/diagnosis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: diseaseInput })
      });
      console.log(res);
      
      const data = await res.json();
      console.log(data);
      
      setDiagnosisResult(data.result || 'No diagnosis available.');
    } catch (err) {
      console.error(err);
      setDiagnosisResult('Error analyzing symptoms.');
    }
  };

  // Planner toggle
  const toggleBed = idx => {
    const beds = [...plannerData.beds];
    beds[idx] = !beds[idx];
    setPlannerData({ beds });
  };

  const clearLayout = () => setPlannerData({ beds: [] });

  return (
    <div className="p-6 bg-gray-50 rounded-lg shadow-lg max-w-4xl mx-auto">
      <nav className="flex flex-wrap gap-2 mb-6">
        {['planner', 'diagnosis', 'resources'].map(tab => (
          <button
            key={tab}
            className={`px-4 py-2 rounded capitalize ${
              activeTab === tab
                ? 'bg-green-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === 'planner' ? 'Garden Planner' : tab === 'diagnosis' ? 'Disease Diagnosis' : 'Resources'}
          </button>
        ))}
      </nav>

      {/* Garden Planner */}
      {activeTab === 'planner' && (
        <div className="space-y-6">
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <FiTool className="mr-2" /> Garden Layout Planner
            </h2>
            <div className="grid grid-cols-6 gap-2 mb-4">
              {Array.from({ length: 24 }).map((_, idx) => (
                <div
                  key={idx}
                  className={`h-16 border-2 rounded cursor-pointer transition-colors flex items-center justify-center ${
                    plannerData.beds[idx]
                      ? 'bg-green-200 border-green-600'
                      : 'bg-gray-50 border-gray-200'
                  }`}
                  onClick={() => toggleBed(idx)}
                >
                  {plannerData.beds[idx] && '🌱'}
                </div>
              ))}
            </div>
            <button
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 flex items-center"
              onClick={clearLayout}
            >
              <FiRefreshCw className="mr-2" /> Clear Layout
            </button>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-2 flex items-center">
              <FiBook className="mr-2" /> Advanced Garden Planner
            </h3>
            <p className="text-gray-600 mb-4">
              Unlock advanced layout tools to customize your garden beds, pathways, and plant groupings with precision and ease.
            </p>
            <a
              href="https://my-garden.gardena.com/int"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-green-700 font-medium hover:underline"
            >
              Explore the Advanced Planner →
            </a>
      </div>

        </div>
      )}

      {/* Disease Diagnosis */}
      {activeTab === 'diagnosis' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <FiVideo className="mr-2" /> Plant Health Checker
            </h2>
            <textarea
              rows={4}
              placeholder="Describe plant symptoms..."
              className="w-full p-3 border rounded-lg mb-4"
              value={diseaseInput}
              onChange={e => setDiseaseInput(e.target.value)}
            />
            <button
              onClick={diagnoseDisease}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
            >
              Analyze Symptoms
            </button>
          </div>

          {diagnosisResult && (
            <div className="bg-white p-4 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold mb-2 flex items-center">
                <FiFileText className="mr-2" /> Diagnosis Result
              </h3>
              <p className="mb-4 whitespace-pre-line">{diagnosisResult}</p>
              <div className="border-t pt-4">
                <h4 className="font-medium mb-2 flex items-center">
                  <FiBook className="mr-2" /> Recommended Resources
                </h4>
                <ul className="space-y-2">
                    <li className="flex items-center">
                      <FiBook className="mr-2 text-green-600" />
                      <a
                        href={`https://www.cabidigitallibrary.org/doi/pdf/10.5555/20203465548`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-700 hover:underline"
                      >
                        Plant Diseases Diagnosis
                      </a>
                    </li>
                </ul>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Resources Tab */}
      {activeTab === 'resources' && (
        <div className="space-y-8">
          {['articles', 'videos', 'guides'].map(section => (
            <section key={section} className="bg-white p-4 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                {section === 'articles' && <FiBook className="mr-2" />}
                {section === 'videos'   && <FiVideo className="mr-2" />}
                {section === 'guides'   && <FiFileText className="mr-2" />}
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </h2>
              {resources[section].length === 0 ? (
                <p className="text-gray-500">No {section}</p>
              ) : (
                <ul className="space-y-4">
                  {resources[section].map(res => (
                    <li key={res._id} className="flex items-start">
                      {(section === 'videos' ? <FiVideo /> : <FiBook />) &&
                        <span className="mr-3 text-green-600 mt-1">
                          {section === 'videos' ? <FiVideo /> : <FiBook />}
                        </span>}
                      <div className="flex-1">
                        <a
                          href={res.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-green-700 hover:underline"
                        >
                          {res.title}
                        </a>
                        {res.description && (
                          <p className="text-gray-600 text-sm mt-1">
                            {res.description}
                          </p>
                        )}
                        <div className="mt-2">
                          <a
                            href={res.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-green-600 text-sm font-medium hover:underline"
                          >
                            {section === 'videos'
                              ? 'Watch Tutorial →'
                              : section === 'articles'
                              ? 'Read Article →'
                              : 'Download →'}
                          </a>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
