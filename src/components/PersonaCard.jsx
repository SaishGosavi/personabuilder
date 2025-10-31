import React from 'react'

function PersonaCard({ personaData }) {
  return (
    <div className="bg-[#252525] box-border content-stretch flex gap-[29px] items-start overflow-clip p-[50px] relative rounded-[32px] size-full">
      {/* Left Column - Profile Section */}
      <div className="content-stretch flex flex-col gap-[32px] items-center relative shrink-0 w-[625px]">
        {/* Profile Card */}
        <div className="h-[987px] relative shrink-0 w-[619px]">
          <div className="absolute bg-[#1e1a1a] box-border content-stretch flex flex-col gap-[36px] items-center left-0 overflow-clip px-0 py-[48px] rounded-[10px] top-0 w-[619px]">
            <p className="font-manrope font-extrabold leading-[normal] relative shrink-0 text-[#ece7f6] text-[48px] text-center text-nowrap whitespace-pre">
              {personaData.name || 'Kristin Watson'}
            </p>
            <div className="relative shrink-0 size-[409px]">
              <img 
                alt={personaData.name || 'Persona'} 
                className="block max-w-none size-full" 
                height="409" 
                src={personaData.imageUrl || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=409&h=409&fit=crop&crop=face'} 
                width="409" 
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/409x409/333333/cccccc?text=No+Image'
                }}
              />
            </div>
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0">
              <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
                <div className="flex flex-col font-manrope font-semibold h-[44px] justify-center leading-[0] relative shrink-0 text-[24px] text-neutral-400 uppercase w-[193px]">
                  <p className="leading-[normal]">Age</p>
                </div>
                <p className="font-manrope font-medium leading-[normal] relative shrink-0 text-[#eaebf6] text-[32px] w-[333px]">
                  {personaData.age || '27'}
                </p>
              </div>
              <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
                <div className="flex flex-col font-manrope font-semibold h-[44px] justify-center leading-[0] relative shrink-0 text-[24px] text-neutral-400 uppercase w-[193px]">
                  <p className="leading-[normal]">Education</p>
                </div>
                <p className="font-manrope font-medium leading-[normal] relative shrink-0 text-[#eaebf6] text-[32px] w-[333px]">
                  {personaData.education || 'Masters in Business'}
                </p>
              </div>
              <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
                <div className="flex flex-col font-manrope font-semibold h-[44px] justify-center leading-[0] relative shrink-0 text-[24px] text-neutral-400 uppercase w-[193px]">
                  <p className="leading-[normal]">Status</p>
                </div>
                <p className="font-manrope font-medium leading-[normal] relative shrink-0 text-[#eaebf6] text-[32px] w-[333px]">
                  {personaData.status || 'Single'}
                </p>
              </div>
              <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
                <div className="flex flex-col font-manrope font-semibold h-[44px] justify-center leading-[0] relative shrink-0 text-[24px] text-neutral-400 uppercase w-[193px]">
                  <p className="leading-[normal]">Occupation</p>
                </div>
                <p className="font-manrope font-medium leading-[normal] relative shrink-0 text-[#eaebf6] text-[32px] w-[333px]">
                  {personaData.role || 'Sales Manager'}
                </p>
              </div>
              <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
                <div className="flex flex-col font-manrope font-semibold h-[44px] justify-center leading-[0] relative shrink-0 text-[24px] text-neutral-400 uppercase w-[193px]">
                  <p className="leading-[normal]">Location</p>
                </div>
                <p className="font-manrope font-medium leading-[normal] relative shrink-0 text-[#eaebf6] text-[32px] w-[333px]">
                  {personaData.location || 'Sydney'}
                </p>
              </div>
              <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
                <div className="flex flex-col font-manrope font-semibold h-[44px] justify-center leading-[0] relative shrink-0 text-[24px] text-neutral-400 uppercase w-[193px]">
                  <p className="leading-[normal] whitespace-pre-wrap">Tech literate</p>
                </div>
                <p className="font-manrope font-medium leading-[normal] relative shrink-0 text-[#eaebf6] text-[32px] w-[333px]">
                  {personaData.techLiterate || 'High'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quote Section */}
        <div className="bg-[#1e1a1a] box-border content-stretch flex gap-[24px] items-start overflow-clip p-[32px] relative rounded-[15px] shrink-0 w-full">
          <div className="h-[33px] relative shrink-0 w-[38px]">
            <svg width="38" height="33" viewBox="0 0 38 33" fill="none" xmlns="http://www.w3.org/2000/svg" className="block max-w-none size-full">
              <path d="M14.25 0L9.5 10.5H0V33H14.25V19.25H4.75L9.5 8.75L14.25 0ZM33.25 0L28.5 10.5H19V33H33.25V19.25H23.75L28.5 8.75L33.25 0Z" fill="#eaebf6"/>
            </svg>
          </div>
          <p className="font-manrope font-medium leading-[normal] relative shrink-0 text-[#eaebf6] text-[34px] w-[493px]">
            {personaData.quote || 'I am used to with online service and I usually do my online shopping from Instagram.'}
          </p>
        </div>

        {/* Personality Section */}
        <div className="bg-[#1e1a1a] box-border content-stretch flex flex-col gap-[24px] items-start overflow-clip p-[32px] relative rounded-[15px] shrink-0 w-full">
          <p className="font-manrope font-extrabold leading-[normal] relative shrink-0 text-[#9f9f9f] text-[36px] w-[557px]">
            Personality
          </p>
          <div className="box-border content-center flex flex-wrap gap-[12px] items-center p-[4px] relative shrink-0 w-full">
            {(personaData.personality || ['Introvert', 'Thinker', 'Spender', 'Tech-savy']).map((trait, index) => (
              <div key={index} className="bg-[#f2f2f2] box-border content-stretch flex gap-[10px] items-center px-[24px] py-[8px] relative rounded-[56px] shrink-0">
                <p className="font-manrope font-medium leading-[normal] relative shrink-0 text-[34px] text-[color:var(--black,#000000)] text-nowrap whitespace-pre">
                  {trait}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column - Details Section */}
      <div className="basis-0 content-stretch flex flex-col gap-[32px] grow items-start min-h-px min-w-px relative shrink-0">
        {/* Bio Section */}
        <div className="bg-[#1e1a1a] box-border content-stretch flex flex-col gap-[24px] items-start leading-[normal] overflow-clip p-[32px] relative rounded-[15px] shrink-0 w-full">
          <p className="font-manrope font-extrabold relative shrink-0 text-[#9f9f9f] text-[36px] text-nowrap whitespace-pre">
            Bio
          </p>
          <p className="font-manrope font-medium min-w-full relative shrink-0 text-[#eaebf6] text-[32px] w-[min-content]">
            {personaData.bio || 'She currenlty lives in Sydney. She finished her master in businesss and has just been promoted to Sales Manager. She is currently single and like to go out with friends on long holidays.'}
          </p>
        </div>

        {/* Core Needs Section */}
        <div className="bg-[#1e1a1a] box-border content-stretch flex flex-col gap-[24px] items-start overflow-clip p-[32px] relative rounded-[15px] shrink-0 w-full">
          <p className="font-manrope font-extrabold leading-[normal] relative shrink-0 text-[#9f9f9f] text-[36px] text-nowrap whitespace-pre">
            Core needs
          </p>
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
            {(personaData.goals && personaData.goals.length > 0 && personaData.goals[0] ? personaData.goals : ['Need to find people with similar skills that can help her tackle company goals.', 'View all her hirings in an overview ', 'The price of the service is very important']).map((goal, index) => (
              goal.trim() && (
                <div key={index} className="content-stretch flex gap-[16px] items-start leading-[normal] relative shrink-0 w-full">
                  <p className="font-manrope font-extrabold relative shrink-0 text-[#fdfdfd] text-[36px] text-nowrap whitespace-pre">
                    •
                  </p>
                  <p className="basis-0 font-manrope font-medium grow min-h-px min-w-px relative shrink-0 text-[#eaebf6] text-[32px]">
                    {goal}
                  </p>
                </div>
              )
            ))}
          </div>
        </div>

        {/* Frustrations Section */}
        <div className="bg-[#1e1a1a] box-border content-stretch flex flex-col gap-[24px] items-start overflow-clip p-[32px] relative rounded-[15px] shrink-0 w-full">
          <p className="font-manrope font-extrabold leading-[normal] relative shrink-0 text-[#9f9f9f] text-[36px] text-nowrap whitespace-pre">
            Frustrations
          </p>
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
            {(personaData.frustrations && personaData.frustrations.length > 0 && personaData.frustrations[0] ? personaData.frustrations : ['Price is high related to quality they provide', 'Currently finds perect people from past work relations, family, friends and within my circle and online which is tedious', 'Not much choice and comparison not available']).map((frustration, index) => (
              frustration.trim() && (
                <div key={index} className="content-stretch flex gap-[16px] items-center leading-[normal] relative shrink-0 w-full">
                  <p className="font-manrope font-extrabold relative shrink-0 text-[#fdfdfd] text-[36px] text-nowrap whitespace-pre">
                    •
                  </p>
                  <p className="basis-0 font-manrope font-medium grow min-h-px min-w-px relative shrink-0 text-[#eaebf6] text-[32px]">
                    {frustration}
                  </p>
                </div>
              )
            ))}
          </div>
        </div>

        {/* Brands Section */}
        <div className="bg-[#1e1a1a] box-border content-stretch flex flex-col gap-[24px] items-start overflow-clip p-[32px] relative rounded-[15px] shrink-0 w-full">
          <p className="font-manrope font-extrabold leading-[normal] relative shrink-0 text-[#9f9f9f] text-[36px] text-nowrap whitespace-pre">
            Brands
          </p>
          <div className="content-center flex flex-wrap gap-[24px] items-center relative shrink-0 w-full">
            {/* Placeholder brand logos - you can replace with actual brand images */}
            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div key={i} className="h-[95px] relative shrink-0 w-[110px] bg-[#333] rounded flex items-center justify-center">
                <span className="text-[#9f9f9f] text-sm">Brand {i}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Medium & Platform Section */}
        <div className="content-stretch flex gap-[32px] items-center relative shrink-0 w-full">
          {/* Payment Method */}
          <div className="basis-0 bg-[#1e1a1a] box-border content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px overflow-clip p-[32px] relative rounded-[15px] shrink-0">
            <p className="font-manrope font-extrabold leading-[normal] relative shrink-0 text-[#9f9f9f] text-[36px] text-nowrap whitespace-pre">
              Payment medium
            </p>
            <div className="content-center flex flex-wrap gap-[24px] items-center leading-[0] relative shrink-0 w-full">
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
                <div className="[grid-area:1_/_1] box-border content-stretch flex flex-col items-center ml-0 mt-0 relative">
                  <div className="h-[95px] relative shrink-0 w-[110px] bg-[#333] rounded flex items-center justify-center">
                    <span className="text-[#9f9f9f] text-sm">💰</span>
                  </div>
                  <p className="font-manrope font-medium leading-[normal] relative shrink-0 text-[#eaebf6] text-[24px] text-nowrap whitespace-pre">
                    Cash/Cheque
                  </p>
                </div>
              </div>
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
                <div className="[grid-area:1_/_1] h-[95px] ml-[33px] mt-0 relative w-[110px] bg-[#333] rounded flex items-center justify-center">
                  <span className="text-[#9f9f9f] text-sm">💳</span>
                </div>
                <p className="[grid-area:1_/_1] font-manrope font-medium leading-[normal] ml-0 mt-[95px] relative text-[#eaebf6] text-[24px] text-nowrap whitespace-pre">
                  Digital Payment
                </p>
              </div>
            </div>
          </div>

          {/* Platform */}
          <div className="basis-0 bg-[#1e1a1a] box-border content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px overflow-clip p-[32px] relative rounded-[15px] shrink-0">
            <p className="font-manrope font-extrabold leading-[normal] relative shrink-0 text-[#9f9f9f] text-[36px] text-nowrap whitespace-pre">
              Platform
            </p>
            <div className="content-center flex flex-wrap gap-[24px] items-center leading-[0] relative shrink-0 w-full">
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
                <div className="[grid-area:1_/_1] box-border content-stretch flex flex-col items-center ml-0 mt-0 relative">
                  <div className="h-[95px] relative shrink-0 w-[110px] bg-[#333] rounded flex items-center justify-center">
                    <span className="text-[#9f9f9f] text-sm">🖥️</span>
                  </div>
                  <p className="font-manrope font-medium leading-[normal] relative shrink-0 text-[#eaebf6] text-[24px] text-nowrap whitespace-pre">
                    Website
                  </p>
                </div>
              </div>
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
                <div className="[grid-area:1_/_1] h-[95px] ml-[7.5px] mt-0 relative w-[110px] bg-[#333] rounded flex items-center justify-center">
                  <span className="text-[#9f9f9f] text-sm">📱</span>
                </div>
                <p className="[grid-area:1_/_1] font-manrope font-medium leading-[normal] ml-0 mt-[95px] relative text-[#eaebf6] text-[24px] text-nowrap whitespace-pre">
                  Mobile App
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PersonaCard

