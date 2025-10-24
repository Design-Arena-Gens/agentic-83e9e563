import { useState } from 'react'
import { Car, MapPin, Trophy, Play, ChevronRight, ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import './App.css'

interface Scene {
  id: number
  title: string
  description: string
  dialogue: string
  location: string
  image: string
}

const scenes: Scene[] = [
  {
    id: 1,
    title: "Scene 1: Arrival at Dutch Fort",
    description: "A sleek sports car pulls up in front of the Dutch Fort. Imran steps out of the car, looking around with a smile.",
    dialogue: "Hey everyone! Today, I, Imran, from Imran AI Seven, am taking this awesome car for a spin around Surat. First up, the Dutch Fort, then we'll cruise along the Tapi Riverfront and check out some cool spots. Let's go!",
    location: "Dutch Fort, Surat",
    image: "/images/scene1.jpg"
  },
  {
    id: 2,
    title: "Scene 2: Driving Through Dutch Garden",
    description: "The car starts moving. We drive past the Dutch Garden, with the beautiful scenery of Surat in the background.",
    dialogue: "Wow, Surat is such a vibrant city! And this car handles like a dream.",
    location: "Dutch Garden, Surat",
    image: "/images/scene2.jpg"
  },
  {
    id: 3,
    title: "Scene 3: Tapi Riverfront Cruise",
    description: "The car cruises along the Tapi Riverfront. We see the beautiful views of the river and the city skyline.",
    dialogue: "The Tapi Riverfront is so beautiful, isn't it? Surat has a unique charm.",
    location: "Tapi Riverfront, Surat",
    image: "/images/scene3.jpg"
  },
  {
    id: 4,
    title: "Scene 4: Return to Dutch Fort",
    description: "The car returns to the Dutch Fort. Imran gets out of the car, throwing his hands up in excitement.",
    dialogue: "Yes! I made it! That was an amazing drive.",
    location: "Dutch Fort, Surat",
    image: "/images/scene4.jpg"
  },
  {
    id: 5,
    title: "Scene 5: Call to Action",
    description: "Imran addresses the viewers.",
    dialogue: "If you enjoyed this video, don't forget to like and share it. And subscribe to my channel, Imran AI Seven, for more adventures!",
    location: "Dutch Fort, Surat",
    image: "/images/scene5.jpg"
  },
  {
    id: 6,
    title: "Scene 6: Award Ceremony",
    description: "A local celebrity or official presents Imran with a trophy.",
    dialogue: "You drove really well. Here's your prize for completing the Surat challenge in record time!",
    location: "Dutch Fort, Surat",
    image: "/images/scene6.jpg"
  }
]

function App() {
  const [currentScene, setCurrentScene] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  const nextScene = () => {
    if (currentScene < scenes.length - 1) {
      setCurrentScene(currentScene + 1)
    }
  }

  const prevScene = () => {
    if (currentScene > 0) {
      setCurrentScene(currentScene - 1)
    }
  }

  const goToScene = (index: number) => {
    setCurrentScene(index)
  }

  const scene = scenes[currentScene]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="bg-black bg-opacity-50 backdrop-blur-md border-b border-purple-500">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Car className="w-8 h-8 text-purple-400" />
              <h1 className="text-3xl font-bold text-white">Imran AI Seven</h1>
            </div>
            <div className="flex items-center gap-2 text-purple-300">
              <MapPin className="w-5 h-5" />
              <span className="text-lg">Surat Drive Challenge</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Scene Display */}
        <div className="mb-8">
          <Card className="bg-black bg-opacity-40 backdrop-blur-lg border-2 border-purple-500 overflow-hidden">
            <CardContent className="p-0">
              {/* Scene Image */}
              <div className="relative h-96 bg-gradient-to-br from-purple-900 to-slate-800">
                <img 
                  src={scene.image} 
                  alt={scene.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = `https://placehold.co/1200x600/1e1b4b/a78bfa?text=${encodeURIComponent(scene.title)}`
                  }}
                />
                <div className="absolute top-4 left-4 bg-black bg-opacity-70 px-4 py-2 rounded-full">
                  <span className="text-purple-300 font-semibold">Scene {scene.id} of {scenes.length}</span>
                </div>
                <div className="absolute bottom-4 left-4 bg-black bg-opacity-70 px-4 py-2 rounded-full flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-purple-400" />
                  <span className="text-white">{scene.location}</span>
                </div>
              </div>

              {/* Scene Details */}
              <div className="p-6 space-y-4">
                <h2 className="text-2xl font-bold text-white">{scene.title}</h2>
                <p className="text-gray-300 text-lg">{scene.description}</p>
                
                {/* Dialogue Box */}
                <div className="bg-gradient-to-r from-purple-900 to-pink-900 p-4 rounded-lg border-l-4 border-purple-400">
                  <p className="text-white italic text-lg">"{scene.dialogue}"</p>
                  <p className="text-purple-300 mt-2 text-sm">- Imran</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Navigation Controls */}
        <div className="flex justify-center items-center gap-4 mb-8">
          <Button
            onClick={prevScene}
            disabled={currentScene === 0}
            className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed"
            size="lg"
          >
            <ChevronLeft className="w-5 h-5 mr-2" />
            Previous
          </Button>

          <Button
            onClick={() => setIsPlaying(!isPlaying)}
            className="bg-pink-600 hover:bg-pink-700"
            size="lg"
          >
            <Play className="w-5 h-5 mr-2" />
            {isPlaying ? 'Pause' : 'Play'}
          </Button>

          <Button
            onClick={nextScene}
            disabled={currentScene === scenes.length - 1}
            className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed"
            size="lg"
          >
            Next
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </div>

        {/* Scene Timeline */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-white mb-4 text-center">Scene Timeline</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {scenes.map((s, index) => (
              <Card
                key={s.id}
                onClick={() => goToScene(index)}
                className={`cursor-pointer transition-all duration-300 ${
                  currentScene === index
                    ? 'bg-purple-600 border-2 border-purple-400 scale-105'
                    : 'bg-black bg-opacity-40 border border-purple-700 hover:bg-opacity-60'
                }`}
              >
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="text-3xl mb-2">
                      {index === 0 && <Car className="w-8 h-8 mx-auto text-purple-300" />}
                      {index === 1 && <MapPin className="w-8 h-8 mx-auto text-purple-300" />}
                      {index === 2 && <MapPin className="w-8 h-8 mx-auto text-purple-300" />}
                      {index === 3 && <Car className="w-8 h-8 mx-auto text-purple-300" />}
                      {index === 4 && <Play className="w-8 h-8 mx-auto text-purple-300" />}
                      {index === 5 && <Trophy className="w-8 h-8 mx-auto text-purple-300" />}
                    </div>
                    <p className="text-white text-sm font-semibold">Scene {s.id}</p>
                    <p className="text-purple-300 text-xs mt-1">{s.location.split(',')[0]}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Footer Info */}
        <div className="text-center">
          <Card className="bg-black bg-opacity-40 backdrop-blur-lg border border-purple-700 inline-block">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 justify-center mb-3">
                <Trophy className="w-8 h-8 text-yellow-400" />
                <h3 className="text-2xl font-bold text-white">Surat Drive Challenge</h3>
              </div>
              <p className="text-purple-300 text-lg">
                Follow Imran's journey through the beautiful city of Surat
              </p>
              <p className="text-gray-400 mt-2">
                Subscribe to Imran AI Seven for more adventures!
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

export default App
