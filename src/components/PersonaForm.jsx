import React from 'react'

function PersonaForm({ 
  personaData, 
  onNameChange, 
  onAgeChange, 
  onRoleChange, 
  onGoalsChange, 
  onFrustrationsChange, 
  onImageUrlChange,
  onBioChange,
  onQuoteChange
}) {
  return (
    <div className="bg-[#1e1a1a] rounded-[15px] p-8 space-y-6">
      <h2 className="text-3xl font-extrabold text-[#9f9f9f] mb-6">Persona Details</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-[#9f9f9f] text-xl font-semibold mb-2 uppercase">
            Name
          </label>
          <input
            type="text"
            value={personaData.name}
            onChange={(e) => onNameChange(e.target.value)}
            className="w-full bg-[#252525] border border-[#333] rounded-lg px-4 py-3 text-[#eaebf6] text-lg focus:outline-none focus:border-[#555]"
            placeholder="Enter persona name"
          />
        </div>

        <div>
          <label className="block text-[#9f9f9f] text-xl font-semibold mb-2 uppercase">
            Age
          </label>
          <input
            type="text"
            value={personaData.age}
            onChange={(e) => onAgeChange(e.target.value)}
            className="w-full bg-[#252525] border border-[#333] rounded-lg px-4 py-3 text-[#eaebf6] text-lg focus:outline-none focus:border-[#555]"
            placeholder="Enter age"
          />
        </div>

        <div>
          <label className="block text-[#9f9f9f] text-xl font-semibold mb-2 uppercase">
            Role / Occupation
          </label>
          <input
            type="text"
            value={personaData.role}
            onChange={(e) => onRoleChange(e.target.value)}
            className="w-full bg-[#252525] border border-[#333] rounded-lg px-4 py-3 text-[#eaebf6] text-lg focus:outline-none focus:border-[#555]"
            placeholder="Enter role/occupation"
          />
        </div>

        <div>
          <label className="block text-[#9f9f9f] text-xl font-semibold mb-2 uppercase">
            Image URL
          </label>
          <input
            type="text"
            value={personaData.imageUrl}
            onChange={(e) => onImageUrlChange(e.target.value)}
            className="w-full bg-[#252525] border border-[#333] rounded-lg px-4 py-3 text-[#eaebf6] text-lg focus:outline-none focus:border-[#555]"
            placeholder="Enter image URL"
          />
        </div>

        <div>
          <label className="block text-[#9f9f9f] text-xl font-semibold mb-2 uppercase">
            Bio
          </label>
          <textarea
            value={personaData.bio}
            onChange={(e) => onBioChange(e.target.value)}
            rows="4"
            className="w-full bg-[#252525] border border-[#333] rounded-lg px-4 py-3 text-[#eaebf6] text-lg focus:outline-none focus:border-[#555] resize-none"
            placeholder="Enter bio"
          />
        </div>

        <div>
          <label className="block text-[#9f9f9f] text-xl font-semibold mb-2 uppercase">
            Quote
          </label>
          <textarea
            value={personaData.quote}
            onChange={(e) => onQuoteChange(e.target.value)}
            rows="3"
            className="w-full bg-[#252525] border border-[#333] rounded-lg px-4 py-3 text-[#eaebf6] text-lg focus:outline-none focus:border-[#555] resize-none"
            placeholder="Enter quote"
          />
        </div>

        <div>
          <label className="block text-[#9f9f9f] text-xl font-semibold mb-2 uppercase">
            Goals / Core Needs
            <span className="block text-sm font-normal mt-1 text-neutral-400">
              (One per line)
            </span>
          </label>
          <textarea
            value={personaData.goals.join('\n')}
            onChange={(e) => onGoalsChange(e.target.value)}
            rows="5"
            className="w-full bg-[#252525] border border-[#333] rounded-lg px-4 py-3 text-[#eaebf6] text-lg focus:outline-none focus:border-[#555] resize-none"
            placeholder="Enter goals (one per line)"
          />
        </div>

        <div>
          <label className="block text-[#9f9f9f] text-xl font-semibold mb-2 uppercase">
            Frustrations
            <span className="block text-sm font-normal mt-1 text-neutral-400">
              (One per line)
            </span>
          </label>
          <textarea
            value={personaData.frustrations.join('\n')}
            onChange={(e) => onFrustrationsChange(e.target.value)}
            rows="5"
            className="w-full bg-[#252525] border border-[#333] rounded-lg px-4 py-3 text-[#eaebf6] text-lg focus:outline-none focus:border-[#555] resize-none"
            placeholder="Enter frustrations (one per line)"
          />
        </div>
      </div>
    </div>
  )
}

export default PersonaForm

