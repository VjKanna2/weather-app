'use client'
import React from 'react'
import Backgrounds from '@/components/Backgrounds'
import Header from '@/components/Header'
import { setDynamicBackground } from '@/utils/Functions'

const layout = ({children}) => {
    return (
        <Backgrounds centerY videoUrl="">
            <div className='w-full h-full'>
                <Header resetpass />
                <div className="my-8 mx-5 sm:mx-10 pb-8">
                    <div className="max-w-6xl mx-auto">
                        {children}
                    </div>
                </div>
            </div>
        </Backgrounds>
    )
}

export default layout