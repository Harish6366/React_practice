import { useContext, useRef } from "react";
import { PostList } from "../Store/Post_list_Store";


const CreatePost = () => {
  const { addPost } = useContext(PostList)

  const userIdElement = useRef();
  const post_titleElement = useRef();
  const post_bodyElement = useRef();
  const reactionsElement = useRef();
  const tagsElement = useRef();

  const handleSubmit = (event) => {
    event.preventDefault();
    const userId = userIdElement.current.value;
    const postTitle = post_titleElement.current.value;
    const postBody = post_bodyElement.current.value;
    const reactions = reactionsElement.current.value;
    const tags= tagsElement.current.value.split(/(" ")/);

    userIdElement.current.value="";
    post_titleElement.current.value="";
    post_bodyElement.current.value="";
    reactionsElement.current.value="";
    tagsElement.current.value="";



    addPost(userId,postTitle,postBody,reactions,tags)
  };

  return (
    <form className="create-post" onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="userId" className="form-label">
          Enter your userId
        </label>
        <input
          type="text"
          ref={userIdElement}
          className="form-control"
          id="userId" placeholder="Your userdId"
        />
      </div>
      <div className="mb-3">
        <label htmlFor="Title" className="form-label">
          Post Title
        </label>
        <input
          type="text"
          ref={post_titleElement}
          className="form-control"
          id="title" placeholder="How are you feeling today"
        />
      </div>
      <div className="mb-3">
        <label htmlFor="Body" className="form-label">
          Post Content
        </label>
        <textarea
          type="text"
          ref={post_bodyElement}
          className="form-control"
          id="body" placeholder="Tell us more about it"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="Reactions" className="form-label">
          Number of Reactions
        </label>
        <input
          type="text"
          ref={reactionsElement}
          className="form-control"
          id="reactions" placeholder="How many people reacted to your post?"
        />
      </div>
      <div className="mb-3">
        <label htmlFor="tags" className="form-label">
          Enter your hashtags here
        </label>
        <input
          type="text"
          ref={tagsElement}
          className="form-control"
          id="tags" placeholder="Enter your tags using space"
        />
      </div>



      <button type="submit" className="btn btn-primary">Post</button>
    </form>
  );
};

export default CreatePost;
