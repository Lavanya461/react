import './App.css';
import Post from './components/Post';

function App() {

  const image1 = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlClICM_Ds9N1OtH7zrjG_6usEh6s6TR4h2w&s';

  const image2 = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyfhNw_e3tjWjuSNcsSizR7nmElDlnrFmfoA&s';

  const image3 = 'https://broadcastmedia.lt/wp-content/uploads/2025/10/WhatsApp-Image-2025-10-17-at-3.34.51-PM.jpeg';

  return (
    <div className="posts">
      <h1>Mini Image Feed</h1>

      <Post
        image={image1}
        name="Sri Charan Lakkaraju"
      />

      <Post
        image={image2}
        name="Rajshekar Gupta"
      />

      <Post
        image={image3}
        name="Pradeep Ranganathan"
      />

    </div>
  );
}

export default App;