import React from 'react'
import { useUserData } from '../../context/AppContext'
// import portfolio templates
import PortfolioTemplate1 from './templates/PortfolioTemplate1'
import PortfolioTemplate2 from './templates/PortfolioTemplate2'
import PortfolioTemplate3 from './templates/PortfolioTemplate3'
import PortfolioTemplate4 from './templates/PortfolioTemplate4'
import PortfolioTemplate5 from './templates/PortfolioTemplate5'
import PortfolioTemplate6 from './templates/PortfolioTemplate6'

export default function PortfolioPreview({data}){
  const { selectedPortfolioTemplate } = useUserData()

  const TemplateComponent = {
    portfolio1: PortfolioTemplate1,
    portfolio2: PortfolioTemplate2,
    portfolio3: PortfolioTemplate3,
    portfolio4: PortfolioTemplate4,
    portfolio5: PortfolioTemplate5,
    portfolio6: PortfolioTemplate6,
  }[selectedPortfolioTemplate] || PortfolioTemplate1

  return <TemplateComponent data={data} />
}
