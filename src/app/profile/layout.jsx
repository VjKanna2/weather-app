'use client'
import React from 'react'
import Header from '@/components/Header'
import Backgrounds from '@/components/Backgrounds'
import { currentTime, setDynamicBackground } from '@/utils/Functions'

const layout = ({ children }) => {

    return (
        <Backgrounds centerY videoUrl={setDynamicBackground(currentTime())} speed={0.7}>
            <div className='w-full h-full'>
                <Header />
                <div className="my-8 mx-5 sm:mx-10 pb-8">
                    <div className="max-w-6xl mx-auto">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 ml-4">
                            Profile
                        </h1>
                        {children}
                    </div>
                </div>
            </div>
        </Backgrounds>
    )
}

export default layout
