import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import "./App.css";

function App() {


  let intialdata = [
    { date: "2022-09-01", views: 100, article: "Article 1" },

    { date: "2023-09-01", views: 100, article: "Article 1" },

    { date: "2023-09-02", views: 150, article: "Article 2" },

    { date: "2023-09-02", views: 120, article: "Article 3" },

    { date: "2020-09-03", views: 200, article: "Article 4" },
  ];

  const [data, setData] = useState(intialdata);

const viewSort = () => {

  const sortedData = [...data].sort((a, b) => b.views - a.views);
  setData(sortedData);

}

const dateSort = () => { 
  const sortedData = [...data].sort((a, b) => new Date(a.date) - new Date(b.date));
  setData(sortedData);


}

  return (
    <>
      <h1>Date and Views Table</h1>
      <button onClick={dateSort}>Sort by Date</button>
      <button onClick={viewSort}>Sort by Views</button>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Views</th>
            <th>Article</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item,index) => (
            <tr key={index}>
            <td>{item.date}</td>
            <td>{item.views}</td>
            <td>{item.article}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default App;
