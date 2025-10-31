import { useState } from 'react'
import PersonaForm from './components/PersonaForm'
import PersonaCard from './components/PersonaCard'
import './App.css'

function App() {
  const [personaData, setPersonaData] = useState({
    name: 'Kristin Watson',
    age: '27',
    role: 'Sales Manager',
    education: 'Masters in Business',
    status: 'Single',
    location: 'Sydney',
    techLiterate: 'High',
    goals: ['Need to find people with similar skills that can help her tackle company goals.', 'View all her hirings in an overview ', 'The price of the service is very important'],
    frustrations: ['Price is high related to quality they provide', 'Currently finds perect people from past work relations, family, friends and within my circle and online which is tedious', 'Not much choice and comparison not available'],
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=409&h=409&fit=crop&crop=face',
    bio: 'She currenlty lives in Sydney. She finished her master in businesss and has just been promoted to Sales Manager. She is currently single and like to go out with friends on long holidays.',
    quote: 'I am used to with online service and I usually do my online shopping from Instagram.',
    personality: ['Introvert', 'Thinker', 'Spender', 'Tech-savy']
  })

  const handleChange = (field, value) => {
    setPersonaData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleGoalsChange = (value) => {
    const goalsArray = value.split('\n').filter(line => line.trim() !== '')
    setPersonaData(prev => ({
      ...prev,
      goals: goalsArray.length > 0 ? goalsArray : ['']
    }))
  }

  const handleFrustrationsChange = (value) => {
    const frustrationsArray = value.split('\n').filter(line => line.trim() !== '')
    setPersonaData(prev => ({
      ...prev,
      frustrations: frustrationsArray.length > 0 ? frustrationsArray : ['']
    }))
  }

  return (
    <div className="min-h-screen bg-[#252525] p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold text-[#ece7f6] mb-8 text-center">Persona Builder</h1>
        <div className="flex gap-8 items-start">
          <div className="w-1/2">
            <PersonaForm 
              personaData={personaData}
              onNameChange={(value) => handleChange('name', value)}
              onAgeChange={(value) => handleChange('age', value)}
              onRoleChange={(value) => handleChange('role', value)}
              onGoalsChange={handleGoalsChange}
              onFrustrationsChange={handleFrustrationsChange}
              onImageUrlChange={(value) => handleChange('imageUrl', value)}
              onBioChange={(value) => handleChange('bio', value)}
              onQuoteChange={(value) => handleChange('quote', value)}
            />
          </div>
          <div className="w-1/2">
            <PersonaCard personaData={personaData} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App

