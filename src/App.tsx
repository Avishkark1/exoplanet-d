import React, { useState, useEffect, useRef } from "react";
import {
  Upload,
  Search,
  Filter,
  Download,
  Play,
  Settings,
  BarChart3,
  Globe,
  Database,
  Cpu,
  AlertCircle,
  CheckCircle,
  Loader2,
  X,
  Plus,
  Eye,
  RefreshCw,
} from "lucide-react";
import * as THREE from "three";

// Mock API functions (replace with actual API calls)
const API = {
  fetchExoplanets: async (page = 1, filters = {}) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return {
      data: mockExoplanets.slice((page - 1) * 10, page * 10),
      pagination: {
        page,
        totalPages: Math.ceil(mockExoplanets.length / 10),
        totalRecords: mockExoplanets.length,
      },
    };
  },
  predict: async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    return {
      predictedType: [
        "Hot Jupiter",
        "Super-Earth",
        "Neptune-like",
        "Terrestrial",
      ][Math.floor(Math.random() * 4)],
      confidence: 0.75 + Math.random() * 0.24,
      alternatives: [
        { type: "Super-Earth", confidence: 0.15 },
        { type: "Neptune-like", confidence: 0.08 },
      ],
    };
  },
  getModelStats: async () => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return {
      accuracy: 0.92,
      precision: 0.89,
      recall: 0.91,
      f1Score: 0.9,
      classDistribution: {
        "Hot Jupiter": 145,
        "Super-Earth": 203,
        "Neptune-like": 98,
        Terrestrial: 67,
      },
    };
  },
  retrainModel: async (params) => {
    await new Promise((resolve) => setTimeout(resolve, 5000));
    return { success: true, jobId: "retrain-" + Date.now() };
  },
};

// Mock data
const mockExoplanets = [
  {
    id: 1,
    name: "Kepler-442b",
    type: "Super-Earth",
    mass: 2.34,
    radius: 1.34,
    distance: 0.409,
    temperature: 233,
    confidence: 0.94,
  },
  {
    id: 2,
    name: "HD 209458 b",
    type: "Hot Jupiter",
    mass: 0.69,
    radius: 1.38,
    distance: 0.047,
    temperature: 1130,
    confidence: 0.98,
  },
  {
    id: 3,
    name: "Kepler-22b",
    type: "Neptune-like",
    mass: 9.1,
    radius: 2.4,
    distance: 0.85,
    temperature: 262,
    confidence: 0.87,
  },
  {
    id: 4,
    name: "TRAPPIST-1e",
    type: "Terrestrial",
    mass: 0.77,
    radius: 0.92,
    distance: 0.029,
    temperature: 246,
    confidence: 0.91,
  },
  {
    id: 5,
    name: "Kepler-186f",
    type: "Terrestrial",
    mass: 1.17,
    radius: 1.17,
    distance: 0.356,
    temperature: 188,
    confidence: 0.85,
  },
  {
    id: 6,
    name: "55 Cancri e",
    type: "Super-Earth",
    mass: 8.63,
    radius: 2.0,
    distance: 0.016,
    temperature: 2573,
    confidence: 0.96,
  },
  {
    id: 7,
    name: "Kepler-62f",
    type: "Super-Earth",
    mass: 2.8,
    radius: 1.41,
    distance: 0.718,
    temperature: 208,
    confidence: 0.88,
  },
  {
    id: 8,
    name: "WASP-12b",
    type: "Hot Jupiter",
    mass: 1.47,
    radius: 1.79,
    distance: 0.023,
    temperature: 2516,
    confidence: 0.99,
  },
  {
    id: 9,
    name: "Gliese 667 Cc",
    type: "Super-Earth",
    mass: 3.8,
    radius: 1.54,
    distance: 0.125,
    temperature: 277,
    confidence: 0.82,
  },
  {
    id: 10,
    name: "Kepler-69c",
    type: "Super-Earth",
    mass: 6.9,
    radius: 1.7,
    distance: 0.64,
    temperature: 299,
    confidence: 0.79,
  },
];

const typeColors = {
  "Hot Jupiter": "#ff4444",
  "Super-Earth": "#44ff88",
  "Neptune-like": "#4488ff",
  Terrestrial: "#ffaa44",
};

function ExoplanetPlatform() {
  const [activeTab, setActiveTab] = useState("data");
  const [exoplanets, setExoplanets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [selectedPlanets, setSelectedPlanets] = useState([]);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showManualEntry, setShowManualEntry] = useState(false);
  const [predicting, setPredicting] = useState(false);
  const [predictionResult, setPredictionResult] = useState(null);
  const [modelStats, setModelStats] = useState(null);
  const [showHyperparameters, setShowHyperparameters] = useState(false);
  const [retraining, setRetraining] = useState(false);
  const [hyperparams, setHyperparams] = useState({
    learningRate: 0.001,
    epochs: 100,
    batchSize: 32,
  });

  useEffect(() => {
    loadExoplanets();
    loadModelStats();
  }, []);

  const loadExoplanets = async () => {
    setLoading(true);
    const result = await API.fetchExoplanets();
    setExoplanets(result.data);
    setLoading(false);
  };

  const loadModelStats = async () => {
    const stats = await API.getModelStats();
    setModelStats(stats);
  };

  const filteredExoplanets = exoplanets.filter((planet) => {
    const matchesSearch = planet.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || planet.type === filterType;
    return matchesSearch && matchesType;
  });

  const handlePredict = async (data) => {
    setPredicting(true);
    const result = await API.predict(data);
    setPredictionResult(result);
    setPredicting(false);
  };

  const handleRetrain = async () => {
    if (
      !window.confirm(
        "Are you sure you want to retrain the model? This may take several minutes."
      )
    )
      return;
    setRetraining(true);
    await API.retrainModel(hyperparams);
    await loadModelStats();
    setRetraining(false);
    alert("Model retrained successfully!");
  };

  const togglePlanetSelection = (planetId) => {
    setSelectedPlanets((prev) =>
      prev.includes(planetId)
        ? prev.filter((id) => id !== planetId)
        : [...prev, planetId]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Header */}
      <header className="border-b border-purple-500/30 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Globe className="w-8 h-8 text-purple-400" />
              <div>
                <h1 className="text-2xl font-bold">Exoplanet Classifier</h1>
                <p className="text-sm text-purple-300">
                  NASA Space Apps Challenge 2025
                </p>
              </div>
            </div>
            <nav className="flex gap-2">
              {[
                { id: "data", icon: Database, label: "Data" },
                { id: "predict", icon: Cpu, label: "Predict" },
                { id: "visualize", icon: Globe, label: "3D View" },
                { id: "stats", icon: BarChart3, label: "Statistics" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                    activeTab === tab.id
                      ? "bg-purple-600 text-white"
                      : "bg-slate-800/50 hover:bg-slate-700/50"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Data Table Tab */}
        {activeTab === "data" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div className="flex gap-2 flex-wrap">
                <button
                  onClick={() => setShowUploadModal(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
                >
                  <Upload className="w-4 h-4" />
                  Upload Data
                </button>
                <button
                  onClick={() => setShowManualEntry(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Manual Entry
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors">
                  <Download className="w-4 h-4" />
                  Export CSV
                </button>
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search planets..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-purple-500"
                  />
                </div>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-purple-500"
                >
                  <option value="all">All Types</option>
                  <option value="Hot Jupiter">Hot Jupiter</option>
                  <option value="Super-Earth">Super-Earth</option>
                  <option value="Neptune-like">Neptune-like</option>
                  <option value="Terrestrial">Terrestrial</option>
                </select>
              </div>
            </div>

            <div className="bg-slate-800/50 rounded-lg overflow-hidden border border-slate-700">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-900/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold">
                        Select
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold">
                        Name
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold">
                        Type
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold">
                        Mass (M⊕)
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold">
                        Radius (R⊕)
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold">
                        Distance (AU)
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold">
                        Temp (K)
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold">
                        Confidence
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredExoplanets.map((planet) => (
                      <tr
                        key={planet.id}
                        className="border-t border-slate-700 hover:bg-slate-700/30 transition-colors"
                      >
                        <td className="px-4 py-3">
                          <input
                            type="checkbox"
                            checked={selectedPlanets.includes(planet.id)}
                            onChange={() => togglePlanetSelection(planet.id)}
                            className="w-4 h-4 rounded bg-slate-700 border-slate-600"
                          />
                        </td>
                        <td className="px-4 py-3 font-medium">{planet.name}</td>
                        <td className="px-4 py-3">
                          <span
                            className="px-2 py-1 rounded text-xs font-semibold"
                            style={{
                              backgroundColor: typeColors[planet.type] + "33",
                              color: typeColors[planet.type],
                            }}
                          >
                            {planet.type}
                          </span>
                        </td>
                        <td className="px-4 py-3">{planet.mass.toFixed(2)}</td>
                        <td className="px-4 py-3">
                          {planet.radius.toFixed(2)}
                        </td>
                        <td className="px-4 py-3">
                          {planet.distance.toFixed(3)}
                        </td>
                        <td className="px-4 py-3">{planet.temperature}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-2 bg-slate-700 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-green-500"
                                style={{ width: `${planet.confidence * 100}%` }}
                              />
                            </div>
                            <span className="text-sm">
                              {(planet.confidence * 100).toFixed(0)}%
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {selectedPlanets.length > 0 && (
              <div className="bg-purple-900/30 border border-purple-500/50 rounded-lg p-4">
                <p className="text-sm">
                  <strong>{selectedPlanets.length}</strong> planet(s) selected.
                  Switch to <strong>3D View</strong> to visualize them.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Predict Tab */}
        {activeTab === "predict" && (
          <PredictTab
            onPredict={handlePredict}
            predicting={predicting}
            result={predictionResult}
            onClearResult={() => setPredictionResult(null)}
          />
        )}

        {/* 3D Visualization Tab */}
        {activeTab === "visualize" && (
          <Visualization3D
            planets={exoplanets.filter((p) => selectedPlanets.includes(p.id))}
          />
        )}

        {/* Statistics Tab */}
        {activeTab === "stats" && (
          <StatsTab
            stats={modelStats}
            showHyperparameters={showHyperparameters}
            setShowHyperparameters={setShowHyperparameters}
            hyperparams={hyperparams}
            setHyperparams={setHyperparams}
            onRetrain={handleRetrain}
            retraining={retraining}
          />
        )}
      </main>

      {/* Upload Modal */}
      {showUploadModal && (
        <UploadModal
          onClose={() => setShowUploadModal(false)}
          onUpload={loadExoplanets}
        />
      )}

      {/* Manual Entry Modal */}
      {showManualEntry && (
        <ManualEntryModal
          onClose={() => setShowManualEntry(false)}
          onSubmit={loadExoplanets}
        />
      )}
    </div>
  );
}

function PredictTab({ onPredict, predicting, result, onClearResult }) {
  const [formData, setFormData] = useState({
    mass: "",
    radius: "",
    distance: "",
    temperature: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onPredict(formData);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Cpu className="w-6 h-6 text-purple-400" />
          Exoplanet Classification Prediction
        </h2>
        <p className="text-slate-300 mb-6">
          Enter the parameters of an exoplanet to classify its type using our AI
          model.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Mass (Earth masses)
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.mass}
                onChange={(e) =>
                  setFormData({ ...formData, mass: e.target.value })
                }
                className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-purple-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                Radius (Earth radii)
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.radius}
                onChange={(e) =>
                  setFormData({ ...formData, radius: e.target.value })
                }
                className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-purple-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                Orbital Distance (AU)
              </label>
              <input
                type="number"
                step="0.001"
                value={formData.distance}
                onChange={(e) =>
                  setFormData({ ...formData, distance: e.target.value })
                }
                className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-purple-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                Temperature (Kelvin)
              </label>
              <input
                type="number"
                value={formData.temperature}
                onChange={(e) =>
                  setFormData({ ...formData, temperature: e.target.value })
                }
                className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-purple-500"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={predicting}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-700 disabled:cursor-not-allowed rounded-lg font-semibold transition-colors"
          >
            {predicting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Classifying...
              </>
            ) : (
              <>
                <Play className="w-5 h-5" />
                Classify Planet
              </>
            )}
          </button>
        </form>
      </div>

      {result && (
        <div className="bg-slate-800/50 rounded-lg p-6 border border-green-500/50">
          <div className="flex items-start justify-between mb-4">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              Classification Result
            </h3>
            <button
              onClick={onClearResult}
              className="text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-slate-400 mb-2">Predicted Type</p>
              <div className="flex items-center gap-3">
                <span
                  className="px-4 py-2 rounded-lg text-lg font-bold"
                  style={{
                    backgroundColor: typeColors[result.predictedType] + "33",
                    color: typeColors[result.predictedType],
                  }}
                >
                  {result.predictedType}
                </span>
                <span className="text-2xl font-bold">
                  {(result.confidence * 100).toFixed(1)}%
                </span>
              </div>
            </div>

            <div>
              <p className="text-sm text-slate-400 mb-2">
                Alternative Predictions
              </p>
              <div className="space-y-2">
                {result.alternatives.map((alt, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <span className="text-sm">{alt.type}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-purple-500"
                          style={{ width: `${alt.confidence * 100}%` }}
                        />
                      </div>
                      <span className="text-sm w-12 text-right">
                        {(alt.confidence * 100).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Visualization3D({ planets }) {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a1a);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 5, 15);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(
      containerRef.current.clientWidth,
      containerRef.current.clientHeight
    );
    containerRef.current.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffffff, 2, 100);
    pointLight.position.set(0, 0, 0);
    scene.add(pointLight);

    // Central star
    const starGeometry = new THREE.SphereGeometry(1, 32, 32);
    const starMaterial = new THREE.MeshBasicMaterial({ color: 0xffff00 });
    const star = new THREE.Mesh(starGeometry, starMaterial);
    scene.add(star);

    // Add star glow
    const glowGeometry = new THREE.SphereGeometry(1.2, 32, 32);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0xffff00,
      transparent: true,
      opacity: 0.3,
    });
    const starGlow = new THREE.Mesh(glowGeometry, glowMaterial);
    scene.add(starGlow);

    // Add planets
    const planetMeshes = [];
    planets.forEach((planet) => {
      const size = Math.max(0.2, planet.radius * 0.5);
      const distance = planet.distance * 10 + 2;

      const geometry = new THREE.SphereGeometry(size, 32, 32);
      const color = new THREE.Color(typeColors[planet.type] || "#ffffff");
      const material = new THREE.MeshStandardMaterial({ color });

      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(distance, 0, 0);
      mesh.userData = planet;
      scene.add(mesh);
      planetMeshes.push(mesh);

      // Orbit line
      const orbitGeometry = new THREE.BufferGeometry();
      const orbitPoints = [];
      for (let i = 0; i <= 64; i++) {
        const angle = (i / 64) * Math.PI * 2;
        orbitPoints.push(
          Math.cos(angle) * distance,
          0,
          Math.sin(angle) * distance
        );
      }
      orbitGeometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(orbitPoints, 3)
      );
      const orbitMaterial = new THREE.LineBasicMaterial({
        color: 0x444444,
        transparent: true,
        opacity: 0.3,
      });
      const orbit = new THREE.Line(orbitGeometry, orbitMaterial);
      scene.add(orbit);
    });

    // Mouse interaction
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let rotation = { x: 0, y: 0 };

    const onMouseDown = (e) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;
      rotation.y += deltaX * 0.005;
      rotation.x += deltaY * 0.005;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const onWheel = (e) => {
      e.preventDefault();
      camera.position.z += e.deltaY * 0.01;
      camera.position.z = Math.max(5, Math.min(50, camera.position.z));
    };

    containerRef.current.addEventListener("mousedown", onMouseDown);
    containerRef.current.addEventListener("mousemove", onMouseMove);
    containerRef.current.addEventListener("mouseup", onMouseUp);
    containerRef.current.addEventListener("wheel", onWheel);

    // Animation loop
    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Rotate scene based on mouse
      scene.rotation.y = rotation.y;
      scene.rotation.x = rotation.x;

      // Animate planets
      planetMeshes.forEach((mesh, idx) => {
        const angle = Date.now() * 0.0001 * (1 + idx * 0.1);
        const distance = mesh.position.length();
        mesh.position.x = Math.cos(angle) * distance;
        mesh.position.z = Math.sin(angle) * distance;
      });

      renderer.render(scene, camera);
    };
    animate();

    // Cleanup
    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [planets]);

  if (planets.length === 0) {
    return (
      <div className="bg-slate-800/50 rounded-lg p-12 border border-slate-700 text-center">
        <Globe className="w-16 h-16 text-slate-600 mx-auto mb-4" />
        <h3 className="text-xl font-bold mb-2">No Planets Selected</h3>
        <p className="text-slate-400">
          Select planets from the Data tab to visualize them in 3D space.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
        <h3 className="font-bold mb-2">3D Visualization Controls</h3>
        <ul className="text-sm text-slate-300 space-y-1">
          <li>• Drag to rotate the view</li>
          <li>• Scroll to zoom in/out</li>
          <li>• Planet size represents radius</li>
          <li>• Distance from star represents orbital distance</li>
          <li>• Color represents planet type</li>
        </ul>
      </div>

      <div
        ref={containerRef}
        className="bg-slate-900 rounded-lg border border-slate-700 overflow-hidden"
        style={{ height: "600px" }}
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {planets.map((planet) => (
          <div
            key={planet.id}
            className="bg-slate-800/50 rounded-lg p-4 border border-slate-700"
          >
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: typeColors[planet.type] }}
              />
              <h4 className="font-bold text-sm">{planet.name}</h4>
            </div>
            <div className="text-xs text-slate-400 space-y-1">
              <p>Type: {planet.type}</p>
              <p>Radius: {planet.radius.toFixed(2)} R⊕</p>
              <p>Distance: {planet.distance.toFixed(3)} AU</p>
              <p>Temp: {planet.temperature} K</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatsTab({
  stats,
  showHyperparameters,
  setShowHyperparameters,
  hyperparams,
  setHyperparams,
  onRetrain,
  retraining,
}) {
  if (!stats) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-purple-400" />
      </div>
    );
  }

  const metrics = [
    { label: "Accuracy", value: stats.accuracy, color: "bg-blue-500" },
    { label: "Precision", value: stats.precision, color: "bg-green-500" },
    { label: "Recall", value: stats.recall, color: "bg-yellow-500" },
    { label: "F1 Score", value: stats.f1Score, color: "bg-purple-500" },
  ];

  const total = Object.values(stats.classDistribution).reduce(
    (a, b) => a + b,
    0
  );

  return (
    <div className="space-y-6">
      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="bg-slate-800/50 rounded-lg p-6 border border-slate-700"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-slate-400">
                {metric.label}
              </h3>
              <BarChart3 className="w-4 h-4 text-slate-500" />
            </div>
            <p className="text-3xl font-bold mb-3">
              {(metric.value * 100).toFixed(1)}%
            </p>
            <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
              <div
                className={`h-full ${metric.color}`}
                style={{ width: `${metric.value * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Class Distribution */}
      <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700">
        <h3 className="text-lg font-bold mb-4">Classification Distribution</h3>
        <div className="space-y-4">
          {Object.entries(stats.classDistribution).map(([type, count]) => (
            <div key={type}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: typeColors[type] }}
                  />
                  <span className="font-medium">{type}</span>
                </div>
                <span className="text-sm text-slate-400">
                  {count} ({((count / total) * 100).toFixed(1)}%)
                </span>
              </div>
              <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full transition-all"
                  style={{
                    width: `${(count / total) * 100}%`,
                    backgroundColor: typeColors[type],
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hyperparameters Section */}
      <div className="bg-slate-800/50 rounded-lg border border-slate-700 overflow-hidden">
        <button
          onClick={() => setShowHyperparameters(!showHyperparameters)}
          className="w-full flex items-center justify-between p-6 hover:bg-slate-700/30 transition-colors"
        >
          <div className="flex items-center gap-3">
            <Settings className="w-5 h-5 text-purple-400" />
            <div className="text-left">
              <h3 className="text-lg font-bold">Advanced Settings</h3>
              <p className="text-sm text-slate-400">
                Configure hyperparameters and retrain model
              </p>
            </div>
          </div>
          <div
            className={`transform transition-transform ${
              showHyperparameters ? "rotate-180" : ""
            }`}
          >
            ▼
          </div>
        </button>

        {showHyperparameters && (
          <div className="p-6 border-t border-slate-700 space-y-6">
            <div className="bg-yellow-900/20 border border-yellow-500/50 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold text-yellow-400 mb-1">Warning</p>
                <p className="text-slate-300">
                  Retraining the model will take several minutes and may affect
                  current predictions. Only adjust these parameters if you
                  understand their impact.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Learning Rate
                </label>
                <input
                  type="number"
                  step="0.0001"
                  value={hyperparams.learningRate}
                  onChange={(e) =>
                    setHyperparams({
                      ...hyperparams,
                      learningRate: parseFloat(e.target.value),
                    })
                  }
                  className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-purple-500"
                />
                <p className="text-xs text-slate-400 mt-1">
                  Range: 0.0001 - 0.1
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Epochs</label>
                <input
                  type="number"
                  value={hyperparams.epochs}
                  onChange={(e) =>
                    setHyperparams({
                      ...hyperparams,
                      epochs: parseInt(e.target.value),
                    })
                  }
                  className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-purple-500"
                />
                <p className="text-xs text-slate-400 mt-1">Range: 10 - 1000</p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Batch Size
                </label>
                <input
                  type="number"
                  value={hyperparams.batchSize}
                  onChange={(e) =>
                    setHyperparams({
                      ...hyperparams,
                      batchSize: parseInt(e.target.value),
                    })
                  }
                  className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-purple-500"
                />
                <p className="text-xs text-slate-400 mt-1">Range: 8 - 128</p>
              </div>
            </div>

            <button
              onClick={onRetrain}
              disabled={retraining}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-orange-600 hover:bg-orange-700 disabled:bg-slate-700 disabled:cursor-not-allowed rounded-lg font-semibold transition-colors"
            >
              {retraining ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Retraining Model...
                </>
              ) : (
                <>
                  <RefreshCw className="w-5 h-5" />
                  Retrain Model
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function UploadModal({ onClose, onUpload }) {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);

    // Simulate upload
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setUploading(false);
    onUpload();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-lg max-w-lg w-full border border-slate-700">
        <div className="flex items-center justify-between p-6 border-b border-slate-700">
          <h3 className="text-xl font-bold">Upload Exoplanet Data</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              dragActive
                ? "border-purple-500 bg-purple-500/10"
                : "border-slate-600"
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <p className="text-lg mb-2">Drag and drop your file here</p>
            <p className="text-sm text-slate-400 mb-4">or</p>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
            >
              Browse Files
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,.json"
              onChange={handleChange}
              className="hidden"
            />
            <p className="text-xs text-slate-400 mt-4">
              Supported formats: CSV, JSON
            </p>
          </div>

          {file && (
            <div className="bg-slate-900 rounded-lg p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-600/20 rounded-lg flex items-center justify-center">
                  <Database className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className="font-medium">{file.name}</p>
                  <p className="text-sm text-slate-400">
                    {(file.size / 1024).toFixed(2)} KB
                  </p>
                </div>
              </div>
              <button
                onClick={() => setFile(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        <div className="flex gap-3 p-6 border-t border-slate-700">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleUpload}
            disabled={!file || uploading}
            className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-700 disabled:cursor-not-allowed rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            {uploading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Uploading...
              </>
            ) : (
              "Upload"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

function ManualEntryModal({ onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    name: "",
    mass: "",
    radius: "",
    distance: "",
    temperature: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setSubmitting(false);
    onSubmit();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-lg max-w-2xl w-full border border-slate-700">
        <div className="flex items-center justify-between p-6 border-b border-slate-700">
          <h3 className="text-xl font-bold">Manual Exoplanet Entry</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Planet Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-purple-500"
              required
              placeholder="e.g., Kepler-442b"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Mass (Earth masses)
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.mass}
                onChange={(e) =>
                  setFormData({ ...formData, mass: e.target.value })
                }
                className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-purple-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Radius (Earth radii)
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.radius}
                onChange={(e) =>
                  setFormData({ ...formData, radius: e.target.value })
                }
                className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-purple-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Orbital Distance (AU)
              </label>
              <input
                type="number"
                step="0.001"
                value={formData.distance}
                onChange={(e) =>
                  setFormData({ ...formData, distance: e.target.value })
                }
                className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-purple-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Temperature (Kelvin)
              </label>
              <input
                type="number"
                value={formData.temperature}
                onChange={(e) =>
                  setFormData({ ...formData, temperature: e.target.value })
                }
                className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-purple-500"
                required
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-700 disabled:cursor-not-allowed rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Adding...
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  Add Planet
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ExoplanetPlatform;
