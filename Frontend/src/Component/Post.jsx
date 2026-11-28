import PropTypes from 'prop-types'

export function Post({title, contents , author}){
    return (
        <article  style={{backgroundColor:"lightblue"  , color:"purple" , fontSize:"20px" , fontWeight:"bold" , borderRadius:"20px"}}>
            
            <h3>{title}</h3>
            <div>{contents}</div>
            {
                author && (
                    <em>
                        <br/>
                        Written by <strong>{author}</strong>                   
                    </em>
                )
            }
        </article>
    )
}

Post.propTypes = {
   title: PropTypes.string.isRequired,
   contents:PropTypes.string,
   author:PropTypes.string,
}