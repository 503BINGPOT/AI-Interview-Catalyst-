import React from 'react'

const home = () => {
  return (
    <main className='home'>
        <div className='left'>
            <textarea name='jobDescription' id='jobDescription' placeholder='Enter job description
            here..'></textarea>
        </div>
        <div className='right'>
            <label htmlFor='resume'>Upload Resume</label>
        </div>
    </main>
  )
}

export default home