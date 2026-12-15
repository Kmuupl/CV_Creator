import './App.css'

function App() {
  return (
    <>
  <button type="button">Create CV</button>
    <div id="log">
      <p>Do you want to save CV at account?</p>
      <a href="#">Sign in</a>
      <a href="#">Sign up</a>
    </div>
    <div id="GitHub" hidden>
      <button type="button">GitHub</button>
    </div>
    <div id="chooseRepo" hidden>
      <h1>Choose Your Repo:</h1>
      <dialog id="itemsModal">
        <form method="dialog" id="itemsForm">
          <div className="controls">
            <label><input type="checkbox" id="selectAll" />All</label>
            <span id="counter">0</span>
          </div>
          <div id="itemsList" className="items-list">
            Please wait...
          </div>
          <div className="actions">
            <button type="button" id="cancelBtn">Cancel</button>
            <button type="submit" id="confirmBtn" disabled>Create</button>
          </div>
        </form>
      </dialog>
    </div>
    <div id="CV" hidden>
      {/*тут должно высвечиваться резюме, которое можно подредактировать*/ }
      <button type="button">Download CV</button>
      <div>
        <p>Do you want to save CV at account?</p>
        <a href="#">Sign in</a>
        <a href="#">Sign up</a>
      </div>
    </div>
    </>
  )
}
export default App