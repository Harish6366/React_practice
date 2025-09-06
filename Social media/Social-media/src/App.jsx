import { useState } from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import './App.css';
import Header from './components/header';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';
import CreatePost from "./components/Create_post";
import Post_list from './components/Post_list';
import PostListProvider from './Store/Post_list_Store';

function App() {
  const [SelectedTab, setSelectedTab] = useState("Create Post");

  return (
    <PostListProvider>
      <div className='app-container'>
        <Header />
        <div className='main-content-wrapper'>
          <Sidebar SelectedTab={SelectedTab} setSelectedTab={setSelectedTab} />
          <div className='content'>
            {SelectedTab === "Home" ? (<Post_list />) : (<CreatePost />)}
          </div>
        </div>
        <Footer />
      </div>
    </PostListProvider>
  );
}

export default App;