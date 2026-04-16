import React from 'react'
import { useUserData } from '../../context/AppContext'
import Template1 from './templates/Template1'
import Template2 from './templates/Template2'
import Template3 from './templates/Template3'
import Template4 from './templates/Template4'
import Template5 from './templates/Template5'
import Template6 from './templates/Template6'
import Template7 from './templates/Template7'
import Template8 from './templates/Template8'

export default function ResumePreview({data}){
  // select which template component to render
  const { selectedTemplate } = useUserData()

  // use simple mapping to pick component
  const TemplateComponent = {
    template1: Template1,
    template2: Template2,
    template3: Template3,
    template4: Template4,
    template5: Template5,
    template6: Template6,
    template7: Template7,
    template8: Template8,
  }[selectedTemplate] || Template1

  // render chosen template, passing data
  return <TemplateComponent data={data} />
}
