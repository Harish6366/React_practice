import { createContext, useReducer } from "react";

// const DEFAULT_CONTEXT = {
//     postList: [],
//     addPost: () => { },
//     deletePost: () => { }
// }

export const PostList = createContext({
    postList: [],
    addPost: () => { },
    deletePost: () => { }
});

const postListReducer = (currPostList, action) => {
  // A single return statement is often cleaner.
  if (action.type === 'DELETE_POST') {
    return currPostList.filter(
      (post) => post.id !== action.payload.postId
    );
  } 
  else if (action.type === 'ADD_POST') {
    // Corrected mismatched quotes.
    // Assuming action.payload is the new post object.
    return [action.payload, ...currPostList];
  }
  
  // This is the missing part: The default case.
  // It returns the current state if no action matches.
  return currPostList;
};

const PostListProvider = ({ children }) => {
    const [postList, dispatchPostList] = useReducer(
        postListReducer,
        DEFAULT_POST_LIST
    );

    const addPost = (userId, postTitle, postBody, reactions, tags) => {
        dispatchPostList({
            type: 'ADD_POST',
            payload: {
                id: Date.now(),
                title: postTitle,
                body: postBody,
                reactions: reactions,
                userID: userId,
                tags: tags

            }
        })
    };

    const deletePost = (postId) => {
        dispatchPostList({
            type: 'DELETE_POST',
            payload: {
                postId,
            },

        })
    };

    return (
        <PostList.Provider value={{ postList, addPost, deletePost }}>
            {children}
        </PostList.Provider>
    );
};

const DEFAULT_POST_LIST = [
    {
        id: "1",
        title: 'Tumati Hills',
        body: 'Hi friends!, Enjoying the hill top view',
        reactions: 2,
        userID: 'user-1',
        tags: ['vacation', 'Ballari', 'Refreshing']
    },
    {
        id: '2',
        title: 'Mysuru Palace',
        body: "Amazed art work and the construction of this great palace",
        reactions: 15,
        userID: 'user-10',
        tags: ['vacation', 'Ballari', 'Refreshing']
    }

];

export default PostListProvider;
