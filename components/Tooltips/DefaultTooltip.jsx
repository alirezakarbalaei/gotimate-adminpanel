import React from 'react'

const DefaultTooltip = () => {
  return (
<>    
<div  class="absolute z-10 inline-block px-3 py-2 text-sm font-medium text-black transition-opacity duration-300 bg-gray-900 rounded-lg shadow-sm opacity-0 tooltip dark:bg-gray-700">
    Tooltip content
    <div class="tooltip-arrow" dataPopperArrow></div>
</div>
</>
  )
}

export default DefaultTooltip