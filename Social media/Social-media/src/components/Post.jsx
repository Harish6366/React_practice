import { useContext } from "react";
import { MdDelete } from "react-icons/md";
import { PostList } from "../Store/Post_list_Store";
const Post = ({ post }) => {

  const {deletePost} = useContext(PostList);


  return (
    <div className="card post-card" style={{ width: "22rem" }}>
      {/* <img src="..." classNameName="card-img-top" alt="..."> */}
      <div className="card-body">
        <h5 className="card-title">{post.title}
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" onClick={ () => deletePost(post.id)}>
            {/* {post.reactions} */}
            

            <MdDelete />
            <span className="visually-hidden">unread messages</span>
          </span>
        </h5>
        <p className="card-text">{post.body}</p>
        {/* <a href="#" classNameName="btn btn-primary">Go somewhere</a> */}
        {post.tags.map(tag => <span key={tag} className="badge text-bg-primary hashtag">{tag}</span>)}
        <div  className="alert alert-success reactions" role="alert">
          This Post has been reacted by {post.reactions} people

        </div>

      </div>
    </div>
  );
}

export default Post;