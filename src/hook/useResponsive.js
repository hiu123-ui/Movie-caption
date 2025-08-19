import React from 'react'
import { useMediaQuery } from 'react-responsive'
const useResponsive = () => {
    const isDestop = useMediaQuery({
        minWidth: 1024,
      });
      const isTablet = useMediaQuery({
        minWidth: 640,
        maxWidth: 1024,
      });
      const isMobile = useMediaQuery({
        maxWidth: 639,
      })
  return (
    {
        isDestop,
        isTablet,
        isMobile,
    }
  )
}

export default useResponsive