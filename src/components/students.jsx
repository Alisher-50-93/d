import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Students = () => {
  const [student, setStudent] = useState([]);

  useEffect(() => {
    axios
      .get('https://dummyjson.com/users/limit=5')
      .then(res => setStudent(res.data.users))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      {student.map(item => (
        <div key={item.id}>
          <h3>{item.firstName}</h3>
          <p>{item.lastName}</p>
          <em>{item.email}</em><br />
          <Link to={`/student/${item.id}`}>
            <button>Batafsil</button>
          </Link>
        </div>
      ))}
    </div>
  );
};

export default Students;