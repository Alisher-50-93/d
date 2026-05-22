import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const SingleRoute = () => {
  const [student, setStudent] = useState([]);
  const params = useParams();

  console.log(params);

  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/users')
      .then(res => setStudent(res.data))
      .catch(err => console.error(err));
  }, []);

  const user = student.find(
    s => s.id === parseInt(params.id)
  );

  if (!user) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <Link to={'/'}>Orqaga</Link>

      <div>
        <h2>{user.name}</h2>
        <p>{user.email}</p>
      </div>
    </div>
  );
};

export default SingleRoute;