
import React, { useState } from 'react'
import "./post.css"

function Post(props) {

    let [count, setCount] = useState(0)
    let [isLiked, setIsLiked] = useState(false)

    let like = () => {
        if (isLiked === false) {
            setCount(count + 1)
            setIsLiked(true)
        }
        else {
            setCount(count - 1)
            setIsLiked(false)
        }
    }

    return (
        <div className='post-container'>

            <div className='post-img'>
                <img src={props.img} alt="Instagram post" />
            </div>

            <div className='post-content'>
                <p className='post-decription'>{props.description}</p>
                <p className='post-date'>{props.date}</p>
            </div>

            <div className='post-actions'>
                <button
                    className={`post-like ${isLiked ? "liked" : ""}`}
                    onClick={like}
                >
                    {isLiked ? "♥" : "♡"}
                </button>

                <p className='post-count'>{count} Likes</p>
            </div>

        </div>
    )
}

export default Post
