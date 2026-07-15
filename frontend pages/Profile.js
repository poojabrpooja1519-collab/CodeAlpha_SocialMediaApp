import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

function Profile() {
  const { id } = useParams();
  const [profileUser, setProfileUser] = useState(null);
  const { user } = useAuth();

  const fetchUser = () => {
    axios.get(`http://localhost:5000/api/users/${id}`)
      .then((res) => setProfileUser(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchUser();
  }, [id]);

  const handleFollow = async () => {
    if (!user) {
      alert('Please login to follow');
      return;
    }
    try {
      await axios.post(`http://localhost:5000/api/users/${id}/follow`, { followerId: user.id });
      fetchUser();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to follow');
    }
  };

  const handleUnfollow = async () => {
    try {
      await axios.post(`http://localhost:5000/api/users/${id}/unfollow`, { followerId: user.id });
      fetchUser();
    } catch (err) {
      alert('Failed to unfollow');
    }
  };

  if (!profileUser) return <p style={{ padding: '30px' }}>Loading...</p>;

  const isFollowing = user && profileUser.followers.includes(user.id);
  const isOwnProfile = user && user.id === profileUser._id;

  return (
    <div style={{ padding: '30px', maxWidth: '500px', margin: '0 auto' }}>
      <h1>{profileUser.name}</h1>
      <p>{profileUser.bio || 'No bio yet'}</p>
      <p>
        <strong>{profileUser.followers.length}</strong> Followers &nbsp;
        <strong>{profileUser.following.length}</strong> Following
      </p>

      {user && !isOwnProfile && (
        isFollowing ? (
          <button onClick={handleUnfollow} style={{ padding: '8px 20px', background: '#ccc', border: 'none', borderRadius: '5px' }}>
            Unfollow
          </button>
        ) : (
          <button onClick={handleFollow} style={{ padding: '8px 20px', background: '#222', color: '#fff', border: 'none', borderRadius: '5px' }}>
            Follow
          </button>
        )
      )}
    </div>
  );
}

export default Profile;