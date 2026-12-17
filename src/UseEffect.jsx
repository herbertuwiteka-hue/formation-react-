import { useEffect, useState } from "react";
import axios from "axios";

function UseEffect() {

 const [count, setCount] = useState(0);
 const [checked, setChecked] = useState(true);
 const [students, setStudents] = useState([]);

 // useEffect sans tableau : initialisation et mise à jour du composant
 //useEffect(() => {
    // console.log('UseEffect initial ...');
    // setCount(count + 1);
    // console.log('UseEffect mise à jour ...', count  );
  //});

  // useEffect avec tableau vide : initialisation du composant
//   useEffect(() => {
    // use fetch get data for public path
//     fetch('/data.json')
//       .then((response) => response.json())
//       .then((data) => {
//         console.log("Les données sont: " + JSON.stringify(data));
//         setStudents(data);
//       })
//       .catch((error) => {
//         console.error('Error fetching data:', error);
//       });
//   }, [checked]);

// use Axios to fetch data from public path

useEffect(async () => {
    const response = await axios.get('/data.json');
    setStudents(response.data);
  }, [checked]);

  // useEffect avec tableau de dépendances : initialisation et mise à jour du composant
//   useEffect(() => {
//     console.log('UseEffect initial ...');
//     //  setCount((count) => count + 1);
//      console.log('UseEffect mise à jour ...', count  );
//   }, [count, checked]);

  // useEffect pour le nettoyage ( Destruction  ) du composant
//  useEffect(() => {
//     console.log('UseEffect initial    ...');

//      return () => {
//       console.log('UseEffect nettoyage ...');
//      }
//     }, []);


  return (
    <div>
      <h1>UseEffect</h1>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
        />
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nom</th>
              <th>Prénom</th>
              <th>Age</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.nom}</td>
                <td>{student.prenom}</td>
                <td>{student.age}</td>
                <td>{student.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
  );
}

export default UseEffect;