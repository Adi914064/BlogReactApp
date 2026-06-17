import React from 'react'

const App = () => {
  return (
    <>
    <div>AI Blog</div>
    <ul>
      <li>AI Education</li>
      <li>AI in Finance</li>
      <li>AI in Healthcare</li>
      <li>Ai in Agriculture </li>
      <li>Ai in Transportation</li>
    </ul>
    <form action="#">
      <label htmlFor="name">Name</label>
      <input type="text" id='name' name='name' />
      <br />
      <label htmlFor="email">Email</label>
       <input type="email" id="email"name="email" />
       <br/>
       <label htmlFor="message">Message:</label>
       <textarea id="message" id="message"></textarea>
       <br/>
       <button type='submit'>Submit</button>
    </form>
    </>
  )
}

export default App