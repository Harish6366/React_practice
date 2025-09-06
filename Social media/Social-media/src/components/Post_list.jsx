import { useContext } from "react";
import Post from "./Post";
import { PostList as PostListData } from "../Store/Post_list_Store";
const Post_list=()=>{
    const {postList} = useContext(PostListData)
    
    return (
     <>
     {postList.map((post) => (
        <Post key={post.id} post = {post}/>
    ))}
    </>
    );

}

export default Post_list;