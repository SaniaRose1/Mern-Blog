import { Fragment } from 'react'
import PropTypes from 'prop-types'
import { Post } from './Post.jsx'

export function PostList({ posts = [] }) {
    return (
 <div>
    <hr></hr>
    <h1 style={{color:"purple" , fontStyle:"italic" , fontSize:"60px" , backgroundColor:"lightyellow"}}>My Posts</h1>
 {posts.map((post) => (
 <Post {...post} key={post._id} />
 ))}
 </div>
 )
}

PostList.propTypes = {
 posts: PropTypes.arrayOf(PropTypes.shape(Post.propTypes)).
isRequired,
}