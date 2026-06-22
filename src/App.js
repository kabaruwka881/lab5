import './CSS/App.css';
import { useState } from 'react';
import buildings from './data.js';
import Chart from './components/Chart.js';
import Filter from './components/Filter.js';

function App() {
  const [filter, setFilter] = useState(buildings);
  return (
    <>
      <div>
        <Filter fullData={buildings} filtering={setFilter} />
        <Chart data={filter} />

      </div>
    </>

  );
}

export default App;
