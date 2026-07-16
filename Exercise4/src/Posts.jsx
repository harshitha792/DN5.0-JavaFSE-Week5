import React, { Component } from "react";
import Post from "./Post";

class Posts extends Component {
    constructor(props) {
        super(props);

        this.state = {
            posts: [],
        };
    }

    loadPosts() {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then((response) => response.json())
            .then((data) => {
                const postList = data.map(
                    (item) =>
                        new Post(item.userId, item.id, item.title, item.body)
                );

                this.setState({
                    posts: postList,
                });
            })
            .catch((error) => {
                console.error(error);
            });
    }

    componentDidMount() {
        this.loadPosts();
    }

    componentDidCatch(error) {
        alert(`An error occurred: ${error.message}`);
    }

    render() {
        return (
            <div style={{ width: "80%", margin: "30px auto" }}>
                <h1>Blog Posts</h1>

                {this.state.posts.map((post) => (
                    <div
                        key={post.id}
                        style={{
                            padding: "15px",
                            marginBottom: "15px",
                            border: "1px solid gray",
                            borderRadius: "8px",
                        }}
                    >
                        <h2>{post.title}</h2>
                        <p>{post.body}</p>
                    </div>
                ))}
            </div>
        );
    }
}

export default Posts;