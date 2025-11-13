import React from 'react'

const FooterComponent = () => {

    function getYear() {
        const today = new Date()
        const currentYear = today.getFullYear()
        return currentYear;
    }
    

  return (
    <div>
        <footer className='footer'>
            <span>All Right Reserved {getYear()} by harish</span>
        </footer>
    </div>
  )
}

export default FooterComponent