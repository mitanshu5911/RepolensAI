import { useAuth } from '../contexts/AuthContext'

const Settings = () => {
    const { logout } = useAuth();
    const handleLogout =() => {
        logout();
    }
  return (
    <div>
        <button
            onClick={handleLogout}
            className='p-2 border-2 border-black '
        >
            Logout
        </button>
    </div>
  )
}

export default Settings