import { useState ,useEffect} from "react"

function Api(){
  const [obj, val]=useState([]);
  
  useEffect(()=>{
    fetch("https://mimic-server-api.vercel.app/users")
      .then((res) => res.json())
      .then((result) => {
        val(result);
      });
  }, []);
          
return(
      <div>
      <h2>TABLE FETCH API</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>
          {obj.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
);
}
export default Api;
