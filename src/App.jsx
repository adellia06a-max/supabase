import { useEffect, useState} from 'react'
import { getUsers } from './supabase/userService';
import { Button, Spin } from 'antd';
import UserTable from './components/UserTable/UserTable';
import AddNewUser from './components/AddNewUser/AddNewUser';

const App = () => {
  const [users, setUsers] = useState([]);
  const [isShow, setIsShow] = useState(false);

  useEffect(() => {

    const fetchUsers = async () => {
      const {data, error} = await getUsers();
      console.log(data);
      setUsers(data);
    }
    fetchUsers();
  }, [])

  if (users.length === 0) {
    return <Spin size = "large" />
  }
  return (
    <div>
      <Button onClick={() => {
        setIsShow((state) => !state)
      }}>Create new user</Button>
      {isShow && <AddNewUser />}
      <UserTable data={users} />
    </div>
  )
}

export default App