import Hero from '@/components/Hero'
import Navbar from '@/components/Navbar'
import { Input } from '@/components/ui/input'
import React from 'react'
import { PaginationElement } from '../../components/PaginationElement.jsx'
import { Card } from '@/components/ui/card.jsx'
import { Car } from 'lucide-react'
import BlogsDisplay from '@/components/BlogsDisplay.jsx'
import Footer from '@/components/Footer.jsx'

const popularTopics = [
  "🌱 Sustainable Agriculture",
  "🧬 Genetics & Bioinformatics",
  "💻 Data Science & Programming",
  "🧪 Microbiology Research",
  "🌍 Environmental Science",
  "🌾 Soil Health & Fertility",
  "🍅 Horticulture & Crop Science",
  "🧫 Molecular Biology Techniques",
  "🦠 Microbial Ecology",
  "📊 Statistical Analysis in Biology",
  "🧪 Plant Pathology",
  "🌳 Agroforestry & Permaculture",
  "🔬 Genomics & Proteomics",
  "💧 Water & Irrigation Management",
  "🌡️ Climate Change & Agriculture"
];
function ExplorePage() {
  return (
    <>
    <Navbar><Input/></Navbar>  {/* @TODO: ui adject */}
    {/* Hero */}
    <Hero/>
    {/* Popular Category */}   
    <section 
      className='flex overflow-x-auto gap-4 p-4'
      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
    >
      {popularTopics.map((topic, index) => (
        <Card
          key={index}
          className='flex-shrink-0 h-24 p-4 w-52 text-center flex items-center justify-center'
         >
          {topic}
        </Card>
      ))}
    </section>
    {/* blog suggestions */}   
    <BlogsDisplay/>
    {/* pagation */}
    <PaginationElement/>
    <Footer/>
    </>
  )
}

export default ExplorePage